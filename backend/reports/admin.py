# reports/admin.py
from django.contrib import admin
from .models import Organism, Patient, PatientInfo, Test

@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = ("patient_id", "name", "contact_no", "address")
    search_fields = ("patient_id", "name")

@admin.register(PatientInfo)
class PatientInfoAdmin(admin.ModelAdmin):
    list_display = (
        "patient", "sample_type", "sample_no", "age_gender",
        "location", "collected_on", "received_on",
        "referred_by", "reported_on", "institute_name", "test_requested"
    )
    search_fields = ("sample_type", "sample_no", "location")
    list_filter = ("sample_type", "location")

@admin.register(Test)
class TestAdmin(admin.ModelAdmin):
    list_display = ("test_name", "incub_period")
    search_fields = ("test_name",)
    
@admin.register(Organism)
class OrganismAdmin(admin.ModelAdmin):
    list_display = ("patient_info", "organism_isolated", "condition", "growth")
    search_fields = ("organism_isolated", "condition")
    list_filter = ("growth",)