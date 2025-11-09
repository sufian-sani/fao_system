# reports/management/commands/seed_organisms.py
from django.core.management.base import BaseCommand
from reports.models import PatientInfo, Organism

class Command(BaseCommand):
    help = "Seed organisms for PatientInfo id=1"

    def handle(self, *args, **kwargs):
        try:
            patient_info = PatientInfo.objects.get(pk=1)
        except PatientInfo.DoesNotExist:
            self.stdout.write(self.style.ERROR("PatientInfo with id=1 not found"))
            return

        organisms_data = [
            {
                "organism_isolated": "e_coli",
                "condition": "Isolated in aerobic and microaerophilic condition at 37 degrees C",
                "growth": "moderate",
            },
            {
                "organism_isolated": "candida_spp",
                "condition": "Isolated in aerobic and microaerophilic condition at 37 degrees C",
                "growth": "moderate",
            },
        ]

        for data in organisms_data:
            organism, created = Organism.objects.get_or_create(
                patient_info=patient_info,
                organism_isolated=data["organism_isolated"],
                defaults={
                    "condition": data["condition"],
                    "growth": data["growth"],
                },
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f"Created {organism}"))
            else:
                self.stdout.write(self.style.WARNING(f"Already exists: {organism}"))
