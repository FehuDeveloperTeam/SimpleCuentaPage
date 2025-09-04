from django.urls import path
from . import views

app_name = 'app3'

urlpatterns = [
    path("app3/",views.app3,name='app3'),
]