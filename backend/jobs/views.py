from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Job
from .serializers import JobSerializer
from accounts.views import IsEmployer
from rest_framework import status
from django.http import JsonResponse
from django.db.models import Q


@api_view(['POST'])
@permission_classes([IsEmployer])
def create_job(request):
    serializer = JobSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(created_by=request.user)
        return Response(
            {
                "message": "Job created successfully",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def list_jobs(request):
    search = request.GET.get("search")

    if search:
        jobs = Job.objects.filter(
            Q(title__icontains=search)
            | Q(company__icontains=search)
            | Q(location__icontains=search)
        )
    else:
        jobs = Job.objects.all()

    serializer = JobSerializer(jobs, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def job_detail(request, job_id):
    try:
        job = Job.objects.get(id=job_id)
    except Job.DoesNotExist:
        return Response(
            {"message": "Job not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    serializer = JobSerializer(job)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsEmployer])
def my_jobs(request):
    jobs = Job.objects.filter(created_by=request.user)

    serializer = JobSerializer(jobs, many=True)
    return Response(serializer.data)


@api_view(['DELETE'])
@permission_classes([IsEmployer])
def delete_job(request, job_id):
    try:
        job = Job.objects.get(id=job_id)
    except Job.DoesNotExist:
        return Response(
            {"message": "Job not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    if job.created_by != request.user:
        return Response(
            {"message": "You are not allowed to delete this job"},
            status=status.HTTP_403_FORBIDDEN,
        )

    job.delete()

    return Response(
        {"message": "Job deleted successfully"},
        status=status.HTTP_200_OK,
    )


@api_view(['PUT'])
@permission_classes([IsEmployer])
def update_job(request, job_id):
    try:
        job = Job.objects.get(id=job_id)
    except Job.DoesNotExist:
        return Response(
            {"message": "Job not found"},
            status=status.HTTP_404_NOT_FOUND,
        )

    if job.created_by != request.user:
        return Response(
            {"message": "You are not allowed to update this job"},
            status=status.HTTP_403_FORBIDDEN,
        )

    serializer = JobSerializer(job, data=request.data, partial=True)

    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST,
    )
