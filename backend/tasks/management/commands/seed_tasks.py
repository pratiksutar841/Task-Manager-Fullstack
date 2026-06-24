from django.core.management.base import BaseCommand
from tasks.models import Task

class Command(BaseCommand):
    help = 'Seeds the database with sample tasks'

    def handle(self, *args, **options):
        # We can optionally clear existing tasks:
        Task.objects.all().delete()
        
        sample_tasks = [
            {
                "title": "Set up client meeting",
                "description": "Schedule a Zoom call with stakeholders to discuss project deliverables.",
                "status": "pending",
            },
            {
                "title": "Design user database schema",
                "description": "Create entity relationship diagrams and finalize database schemas for task management.",
                "status": "in_progress",
            },
            {
                "title": "Initialize frontend React setup",
                "description": "Set up the template structure, install routing, configure environment variables, and verify setup.",
                "status": "done",
            },
            {
                "title": "Write API documentation",
                "description": "Create OpenAPI/Swagger specifications detailing endpoints, parameters, and error responses.",
                "status": "pending",
            },
            {
                "title": "Configure django-cors-headers",
                "description": "Configure CORS permissions in settings.py to allow requests from http://localhost:3000.",
                "status": "in_progress",
            },
            {
                "title": "Read design specifications",
                "description": "Examine the UX wireframes and color palette specifications provided by the design team.",
                "status": "done",
            },
        ]
        
        created_count = 0
        for task_data in sample_tasks:
            Task.objects.create(
                title=task_data["title"],
                description=task_data["description"],
                status=task_data["status"]
            )
            created_count += 1
            
        self.stdout.write(self.style.SUCCESS(f'Successfully seeded {created_count} tasks!'))
