from rest_framework.decorators import api_view
from rest_framework.response import Response
from reports.models import PatientInfo
from reports.serializers import PatientInfoSerializer

@api_view(['GET'])
def patient_info_list(request):
    infos = PatientInfo.objects.select_related("patient").all()
    serializer = PatientInfoSerializer(infos, many=True)
    return Response(serializer.data)

@api_view(['GET'])
def patient_info_detail(request, id):
    try:
        info = (
            PatientInfo.objects
            .select_related("patient", "test_info")   # single relations
            .prefetch_related("organisms", "antibiotics")  # many relations
            .get(pk=id)
        )

    except PatientInfo.DoesNotExist:
        return Response({"error": "Not found"}, status=404)

    serializer = PatientInfoSerializer(info)
    return Response(serializer.data)