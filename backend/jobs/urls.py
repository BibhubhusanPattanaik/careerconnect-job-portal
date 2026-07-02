from django.urls import path
from .views import (
    create_job,
    list_jobs,
    delete_job,
    update_job,
    my_jobs,
    job_detail,
)

urlpatterns = [
    path("create/", create_job),
    path("", list_jobs),
    path("my/", my_jobs),
    path("delete/<int:job_id>/", delete_job),
    path("update/<int:job_id>/", update_job),
    path("<int:job_id>/", job_detail),
]