from django.core.management.base import BaseCommand
from reports.models import PatientInfo, Antibiotic

class Command(BaseCommand):
    help = "Seed antibiotics for PatientInfo id=1"

    def handle(self, *args, **kwargs):
        try:
            patient_info = PatientInfo.objects.get(pk=1)
        except PatientInfo.DoesNotExist:
            self.stdout.write(self.style.ERROR("PatientInfo with id=1 not found"))
            return

        antibiotics_data = [
            {"antibiotic_name": "amikacin", "sensitivity": "S"},
            {"antibiotic_name": "amoxicillin_clavulanic_acid", "sensitivity": "S"},
            {"antibiotic_name": "cefepime", "sensitivity": "R"},
            {"antibiotic_name": "aztreonam", "sensitivity": "S"},
            {"antibiotic_name": "ceftriaxone", "sensitivity": "R"},
            {"antibiotic_name": "cefuroxime", "sensitivity": "R"},
            {"antibiotic_name": "cefixime", "sensitivity": "R"},
            {"antibiotic_name": "ciprofloxacin", "sensitivity": "R"},
            {"antibiotic_name": "co_trimoxazole", "sensitivity": "R"},
            {"antibiotic_name": "imipenem", "sensitivity": "S"},
        ]

        for data in antibiotics_data:
            obj, created = Antibiotic.objects.get_or_create(
                patient_info=patient_info,
                antibiotic_name=data["antibiotic_name"],
                defaults={"sensitivity": data["sensitivity"]},
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f"Created {obj}"))
            else:
                # update sensitivity if already exists
                obj.sensitivity = data["sensitivity"]
                obj.save()
                self.stdout.write(self.style.WARNING(f"Updated {obj}"))
