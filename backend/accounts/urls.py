from django.urls import path
from .views import (
    test_api,
    register,
    login,
    dashboard,
    employer_only,
    jobseeker_only,
    profile,
)

from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('test/', test_api),
    path('register/', register),
    path('login/', login),
    path('refresh/', TokenRefreshView.as_view()),
    path('dashboard/', dashboard),
    path('employer/', employer_only),
    path('jobseeker/', jobseeker_only),
    path('profile/', profile),
]