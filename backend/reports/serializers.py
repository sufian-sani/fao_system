# reports/serializers.py
from rest_framework import serializers
from .models import Patient, PatientInfo, Test, Organism, Antibiotic

class PatientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = ['patient_id', 'name', 'contact_no', 'address']


class TestSerializer(serializers.ModelSerializer):
    class Meta:
        model = Test
        fields = ['test_name', 'incub_period']


class OrganismSerializer(serializers.ModelSerializer):
    # show human-readable label for organism_isolated
    organism_isolated_display = serializers.CharField(
        source='get_organism_isolated_display', read_only=True
    )
    growth_display = serializers.CharField(
        source='get_growth_display', read_only=True
    )

    class Meta:
        model = Organism
        fields = [
            'organism_isolated', 'organism_isolated_display',
            'condition', 'growth', 'growth_display'
        ]


class AntibioticSerializer(serializers.ModelSerializer):
    antibiotic_name_display = serializers.CharField(
        source='get_antibiotic_name_display', read_only=True
    )
    sensitivity_display = serializers.CharField(
        source='get_sensitivity_display', read_only=True
    )

    class Meta:
        model = Antibiotic
        fields = [
            'antibiotic_name', 'antibiotic_name_display',
            'sensitivity', 'sensitivity_display'
        ]


class PatientInfoSerializer(serializers.ModelSerializer):
    patient = PatientSerializer()
    test_info = TestSerializer()
    organisms = OrganismSerializer(many=True)     # ✅ list of organisms
    antibiotics = AntibioticSerializer(many=True) # ✅ list of antibiotics

    class Meta:
        model = PatientInfo
        fields = [
            'id', 'sample_type', 'sample_no', 'age_gender', 'location',
            'collected_on', 'received_on', 'referred_by', 'reported_on',
            'institute_name', 'test_requested',
            'patient', 'test_info', 'organisms', 'antibiotics'
        ]
