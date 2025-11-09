# reports/models.py
from django.db import models

class Patient(models.Model):
    patient_id = models.CharField(max_length=100, unique=True)
    name = models.CharField(max_length=100, blank=True)
    contact_no = models.CharField(max_length=100, blank=True)
    address = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return f"{self.patient_id} - {self.name}"


class Test(models.Model):
    test_name = models.CharField(max_length=255, null=True, blank=True)   # can be NULL in DB and empty in forms
    incub_period = models.CharField(max_length=100, null=True, blank=True)

    def __str__(self):
        return f"{self.test_name} ({self.incub_period})"

class PatientInfo(models.Model):
    patient = models.OneToOneField(
        Patient, on_delete=models.CASCADE, related_name="info"
    )
    sample_type = models.CharField(max_length=255, blank=True)
    sample_no = models.CharField(max_length=255, blank=True)
    age_gender = models.CharField(max_length=100, blank=True)
    location = models.CharField(max_length=255, blank=True)
    collected_on = models.CharField(max_length=100, blank=True)
    received_on = models.CharField(max_length=100, blank=True)
    referred_by = models.CharField(max_length=100, blank=True)
    reported_on = models.CharField(max_length=100, blank=True)
    institute_name = models.CharField(max_length=255, blank=True)
    test_requested = models.CharField(max_length=255, blank=True)

    # ✅ ForeignKey instead of OneToOne
    test_info = models.ForeignKey(
        Test, on_delete=models.CASCADE, related_name="patient_test_infos",
        null=True,
        blank=True
    )

    def __str__(self):
        return f"{self.patient.patient_id} - {self.sample_type}"

class Organism(models.Model):
    # link many organisms to one PatientInfo
    patient_info = models.ForeignKey(
        "PatientInfo",
        on_delete=models.CASCADE,
        related_name="organisms"   # plural, since it's a collection
    )

    # dropdown for organism isolated
    ORGANISM_CHOICES = [
        ("staphylococcus_aureus", "Staphylococcus aureus"),
        ("e_coli", "Escherichia coli"),
        ("pseudomonas", "Pseudomonas aeruginosa"),
        ("klebsiella", "Klebsiella pneumoniae"),
        ("candida_spp", "Candida spp."),
        # add more organisms as needed
    ]
    organism_isolated = models.CharField(max_length=100, choices=ORGANISM_CHOICES)

    # free text condition
    condition = models.CharField(max_length=255, blank=True, null=True)

    # dropdown for growth
    GROWTH_CHOICES = [
        ("heavy", "Heavy Growth"),
        ("moderate", "Moderate Growth"),
        ("light", "Light Growth"),
        ("no_growth", "No Growth"),
    ]
    growth = models.CharField(max_length=50, choices=GROWTH_CHOICES)

    def __str__(self):
        return f"{self.organism_isolated} ({self.growth})"

class Antibiotic(models.Model):
    patient_info = models.ForeignKey(
        "PatientInfo",
        on_delete=models.CASCADE,
        related_name="antibiotics"
    )

    # dropdown for antibiotic name
    ANTIBIOTIC_CHOICES = [
        ("amikacin", "Amikacin"),
        ("amoxicillin_clavulanic_acid", "Amoxicillin/Clavulanic acid"),
        ("cefepime", "Cefepime"),
        ("aztreonam", "Aztreonam"),
        ("ceftriaxone", "Ceftriaxone"),
        ("cefuroxime", "Cefuroxime"),
        ("cefixime", "Cefixime"),
        ("ciprofloxacin", "Ciprofloxacin"),
        ("co_trimoxazole", "Co-Trimoxazole"),
        ("imipenem", "Imipenem"),
        # add more as needed
    ]
    antibiotic_name = models.CharField(max_length=100, choices=ANTIBIOTIC_CHOICES)

    # dropdown for sensitivity (S or R)
    SENSITIVITY_CHOICES = [
        ("S", "Sensitive"),
        ("R", "Resistant"),
    ]
    sensitivity = models.CharField(max_length=1, choices=SENSITIVITY_CHOICES)

    def __str__(self):
        return f"{self.get_antibiotic_name_display()} ({self.sensitivity})"