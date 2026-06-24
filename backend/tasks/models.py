from django.db import models
from django.core.exceptions import ValidationError

def validate_non_empty(value):
    if not value or str(value).strip() == "":
        raise ValidationError("Title cannot be empty.")

class Task(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('in_progress', 'In Progress'),
        ('done', 'Done'),
    ]

    title = models.CharField(
        max_length=255,
        validators=[validate_non_empty]
    )
    description = models.TextField(blank=True)
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def clean(self):
        super().clean()
        if not self.title or self.title.strip() == "":
            raise ValidationError({'title': "Title cannot be empty."})
        
        valid_statuses = [choice[0] for choice in self.STATUS_CHOICES]
        if self.status not in valid_statuses:
            raise ValidationError({'status': f"Status must be one of: {', '.join(valid_statuses)}"})

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title

