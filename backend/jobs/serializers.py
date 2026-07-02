from rest_framework import serializers
from .models import Job

class JobSerializer(serializers.ModelSerializer):

    class Meta:
        model = Job
        fields = [
            'id',
            'title',
            'description',
            'company',
            'location',
            'salary',
            'job_type',
            'work_mode',
            'experience',
            'skills',
            'deadline',
            'created_at'
        ]

        extra_kwargs = {
            'created_by': {'read_only': True}
        }