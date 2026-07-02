from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Application
from .serializers import ApplicationSerializer
from accounts.views import IsJobSeeker, IsEmployer
from jobs.models import Job


@api_view(['POST'])
@permission_classes([IsJobSeeker])


def apply_job(request, job_id):

    try:
        job = Job.objects.get(id=job_id)
    except Job.DoesNotExist:
        return Response({"error": "Job not found"})

    # Prevent duplicate apply
    if Application.objects.filter(job=job, applicant=request.user).exists():
        return Response({"message": "Already applied"})

    application = Application.objects.create(
        job=job,
        applicant=request.user
    )

    serializer = ApplicationSerializer(application)

    return Response({
        "message": "Applied successfully",
        "data": serializer.data
    })


@api_view(['GET'])
@permission_classes([IsEmployer])
def view_applications(request):

    applications = Application.objects.filter(
        job__created_by=request.user
    )

    serializer = ApplicationSerializer(applications, many=True)

    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsEmployer])
def job_applications(request, job_id):

    try:
        job = Job.objects.get(id=job_id, created_by=request.user)
    except Job.DoesNotExist:
        return Response({"error": "Job not found"})

    applications = Application.objects.filter(job=job)

    serializer = ApplicationSerializer(applications, many=True)

    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsJobSeeker])
def my_applications(request):

    applications = Application.objects.filter(
        applicant=request.user
    )

    serializer = ApplicationSerializer(applications, many=True)

    return Response(serializer.data)


@api_view(['PUT'])
@permission_classes([IsEmployer])
def accept_application(request, application_id):

    try:
        application = Application.objects.get(
            id=application_id,
            job__created_by=request.user
        )
    except Application.DoesNotExist:
        return Response({"error": "Application not found"})

    application.status = "Accepted"
    application.save()

    return Response({"message": "Application Accepted"})


@api_view(['PUT'])
@permission_classes([IsEmployer])
def reject_application(request, application_id):

    try:
        application = Application.objects.get(
            id=application_id,
            job__created_by=request.user
        )
    except Application.DoesNotExist:
        return Response({"error": "Application not found"})

    application.status = "Rejected"
    application.save()

    return Response({"message": "Application Rejected"})


@api_view(['GET'])
@permission_classes([IsEmployer])
def employer_dashboard(request):

    jobs = Job.objects.filter(created_by=request.user)

    applications = Application.objects.filter(
        job__created_by=request.user
    )

    recent_jobs = []

    for job in jobs.order_by("-created_at")[:5]:
        recent_jobs.append({
            "id": job.id,
            "title": job.title,
            "company": job.company,
            "location": job.location,
        })

    data = {
        "total_jobs": jobs.count(),
        "total_applications": applications.count(),
        "accepted": applications.filter(status="Accepted").count(),
        "rejected": applications.filter(status="Rejected").count(),
        "pending": applications.filter(status="Pending").count(),
        "recent_jobs": recent_jobs,
    }

    return Response(data)