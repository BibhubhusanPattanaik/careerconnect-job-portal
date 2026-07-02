from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .models import Resume
from .serializers import ResumeSerializer


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def upload_resume(request):

    try:
        resume = Resume.objects.get(user=request.user)

        serializer = ResumeSerializer(
            resume,
            data=request.data,
            partial=True
        )

    except Resume.DoesNotExist:

        serializer = ResumeSerializer(data=request.data)

    if serializer.is_valid():

        serializer.save(user=request.user)

        return Response({
            "message": "Resume uploaded successfully",
            "data": serializer.data
        })

    return Response(serializer.errors)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def resume_list(request):
    resumes = Resume.objects.select_related("user").all().order_by("-uploaded_at")
    serializer = ResumeSerializer(resumes, many=True)
    return Response(serializer.data)    


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def view_user_resume(request, user_id):

    try:
        resume = Resume.objects.get(user_id=user_id)
    except Resume.DoesNotExist:
        return Response({"message": "No resume uploaded"}, status=404)

    serializer = ResumeSerializer(resume)

    data = serializer.data
    data["username"] = resume.user.username

    return Response(data)


@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_resume(request):

    try:
        resume = Resume.objects.get(user=request.user)
    except Resume.DoesNotExist:
        return Response({"message": "Resume not found"})

    resume.delete()

    return Response({"message": "Resume deleted successfully"})