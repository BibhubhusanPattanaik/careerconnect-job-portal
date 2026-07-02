from django.urls import path
from .views import (
    apply_job,
    view_applications,
    my_applications,
    job_applications,
    accept_application,
    reject_application,
    employer_dashboard,
)

urlpatterns = [
    path("apply/<int:job_id>/", apply_job),

    # Employer APIs
    path("", view_applications),
    path("job/<int:job_id>/", job_applications),
    path("accept/<int:application_id>/", accept_application),
    path("reject/<int:application_id>/", reject_application),

    # Job Seeker API
    path("my/", my_applications),
    path("dashboard/", employer_dashboard),
]