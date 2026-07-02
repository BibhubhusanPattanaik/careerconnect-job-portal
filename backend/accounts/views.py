from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.permissions import BasePermission
from .serializers import RegisterSerializer, LoginSerializer


@api_view(['GET'])
def test_api(request):
    return Response({
        "message": "API is working"
    })


@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "User registered successfully"})
    
    return Response(serializer.errors)

@api_view(['POST'])
def login(request):
    serializer = LoginSerializer(data=request.data)

    if serializer.is_valid():
        return Response(serializer.validated_data)

    return Response(serializer.errors, status=400)    


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard(request):
    return Response({
        "message": "Welcome to dashboard",
        "user": request.user.username
    })


class IsEmployer(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_employer


class IsJobSeeker(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_jobseeker  


@api_view(['GET'])
@permission_classes([IsEmployer])
def employer_only(request):
    return Response({"message": "Hello Employer"})


@api_view(['GET'])
@permission_classes([IsJobSeeker])
def jobseeker_only(request):
    return Response({"message": "Hello Jobseeker"})  


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def profile(request):

    user = request.user

    data = {
        "id": user.id,
        "username": user.username,
        "is_employer": user.is_employer,
        "is_jobseeker": user.is_jobseeker
    }

    return Response(data)    
