from rest_framework import serializers
from .models import Application


class ApplicationSerializer(serializers.ModelSerializer):

    applicant_name = serializers.CharField(source='applicant.username', read_only=True)
    applicant_id = serializers.IntegerField(source='applicant.id', read_only=True)
    job_title = serializers.CharField(source='job.title', read_only=True)

    class Meta:
        model = Application
        fields = '__all__'
        extra_kwargs = {
            'applicant': {'read_only': True}
        }