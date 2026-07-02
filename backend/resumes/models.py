from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()


class Resume(models.Model):
    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )

    resume = models.FileField(upload_to="resumes/")

    uploaded_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.user.username