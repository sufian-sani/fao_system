# reports/management/commands/seed_patients.py
from django.core.management.base import BaseCommand
from reports.models import Patient, PatientInfo

class Command(BaseCommand):
    help = "Seed Patient and PatientInfo tables with sample data"

    def handle(self, *args, **kwargs):
        # Create a patient
        patient, created = Patient.objects.get_or_create(
            patient_id="ABC1111111111",
            defaults={
                "name": "MR. XXXXX",
                "contact_no": "8801XXXXXXXX",
                "address": "XXXXX, Dhaka"
            }
        )

        # Attach PatientInfo rows
        PatientInfo.objects.update_or_create(
            patient=patient,
            sample_type="Wound swab",
            defaults={
                "sample_no": "ABC111111111",
                "age_gender": "XX Y/ MALE",
                "location": "Laboratory",
                "collected_on": "dd/m/yyyy X:XX",
                "received_on": "dd/m/yyyy X:XX",
                "referred_by": "Dr. XXXXXX",
                "reported_on": "dd/m/yyyy X:XX",
                "institute_name": "Int. name",
                "test_requested": "Wound Swab",
            }
        )

        self.stdout.write(self.style.SUCCESS("✅ Patients seeded successfully!"))
