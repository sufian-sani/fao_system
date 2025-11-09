# labreport/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from reports.views import patient_info_detail


urlpatterns = [
    path('patient-info/<int:id>/', patient_info_detail),
]
