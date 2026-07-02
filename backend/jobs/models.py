from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Job(models.Model):

    JOB_TYPES = [
        ("Full Time", "Full Time"),
        ("Part Time", "Part Time"),
        ("Internship", "Internship"),
        ("Contract", "Contract"),
    ]

    WORK_MODES = [
        ("On-site", "On-site"),
        ("Remote", "Remote"),
        ("Hybrid", "Hybrid"),
    ]

    title = models.CharField(max_length=255)
    description = models.TextField()
    company = models.CharField(max_length=255)
    location = models.CharField(max_length=255)

    salary = models.CharField(max_length=100, blank=True)

    job_type = models.CharField(
        max_length=20,
        choices=JOB_TYPES,
        default="Full Time",
    )

    work_mode = models.CharField(
        max_length=20,
        choices=WORK_MODES,
        default="On-site",
    )

    experience = models.CharField(max_length=100, blank=True)

    skills = models.CharField(
        max_length=255,
        blank=True,
        help_text="Comma separated skills"
    )

    deadline = models.DateField(null=True, blank=True)

    created_by = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title