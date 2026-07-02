from django.urls import path
from .views import (
    upload_resume,
    resume_list,
    view_user_resume,
    delete_resume,
)

urlpatterns = [
    path("upload/", upload_resume),
    path("", resume_list),
    path("user/<int:user_id>/", view_user_resume),
    path("delete/", delete_resume),
]