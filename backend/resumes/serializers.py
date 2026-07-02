from rest_framework import serializers
from .models import Resume

class ResumeSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)
    user_id = serializers.IntegerField(source="user.id", read_only=True)

    class Meta:
        model = Resume
        fields = [
            "id",
            "user_id",
            "username",
            "resume",
            "uploaded_at",
        ]