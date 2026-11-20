import unittest
from app.previews import share_screenshots


class SharedScreenshotsTest(unittest.TestCase):
    def setUp(self):
        self.project = dict(slug='vinyl-vote', live_url='https://example.com', screenshot_url='/new.png', screenshot_captured_at='2026-11-20T12:00:00')
        self.hub = dict(slug='vinyl-vote', link='https://example.com', screenshot_url='/old.png', screenshot_captured_at='2026-11-19T12:00:00')

    def test_latest_image_is_shared_in_both_directions_without_mutating_records(self):
        for records, others in [([self.project], [self.hub]), ([self.hub], [self.project])]:
            self.assertEqual(share_screenshots(records, others)[0]['screenshot_url'], '/new.png')
        self.assertEqual(self.hub['screenshot_url'], '/old.png')
        self.hub['screenshot_captured_at'] = '2026-11-21T12:00:00'
        self.assertEqual(share_screenshots([self.project], [self.hub])[0]['screenshot_url'], '/old.png')

    def test_undated_ties_consistently_prefer_project(self):
        self.project['screenshot_captured_at'] = self.hub['screenshot_captured_at'] = None
        for records, others in [([self.project], [self.hub]), ([self.hub], [self.project])]:
            self.assertEqual(share_screenshots(records, others)[0]['screenshot_url'], '/new.png')

    def test_unrelated_or_missing_images_are_not_shared(self):
        self.hub['slug'] = 'different-app'
        self.assertEqual(share_screenshots([self.hub], [self.project])[0]['screenshot_url'], '/old.png')
        self.project['screenshot_url'] = None
        self.assertIsNone(share_screenshots([self.project], [])[0]['screenshot_url'])

    def test_url_matching_preserves_path_and_ignores_trailing_slash(self):
        self.project['slug'] = self.hub['slug'] = None
        self.hub['link'] += '/'
        self.assertEqual(share_screenshots([self.hub], [self.project])[0]['screenshot_url'], '/new.png')
        self.hub['link'] += 'other-app'
        self.assertEqual(share_screenshots([self.hub], [self.project])[0]['screenshot_url'], '/old.png')


class PreviewApiTest(unittest.TestCase):
    def test_list_and_detail_endpoints_use_the_same_latest_screenshot(self):
        from flask import Flask
        from app.models import db, Project, HubItem
        from app.routes import api_bp
        from datetime import datetime
        app = Flask(__name__)
        app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///:memory:'
        app.config['TESTING'] = True
        db.init_app(app)
        app.register_blueprint(api_bp, url_prefix='/api')
        with app.app_context():
            db.create_all()
            project = Project(title='Example', description='Example', tech_stack_json='[]', slug='example', featured=True, visibility='public', screenshot_url='/new.png', screenshot_captured_at=datetime(2026, 11, 20))
            hub = HubItem(title='Example', description='Example', icon='Code', link='https://example.com', categories_json='[]', slug='example', featured=True, visibility='public', screenshot_url='/old.png', screenshot_captured_at=datetime(2026, 11, 19))
            db.session.add_all([project, hub])
            db.session.commit()
            client = app.test_client()
            for endpoint, collection in [('/api/projects', 'projects'), ('/api/hub', 'items'), (f'/api/projects/{project.id}', None), (f'/api/hub/{hub.id}', None)]:
                response = client.get(endpoint)
                self.assertEqual(response.status_code, 200, endpoint)
                payload = response.get_json()
                self.assertEqual((payload[collection][0] if collection else payload)['screenshot_url'], '/new.png')
            self.assertEqual(db.session.get(HubItem, hub.id).screenshot_url, '/old.png')
            db.session.remove()
            db.drop_all()
