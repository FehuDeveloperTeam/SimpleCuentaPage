from django.urls import path
from . import views

app_name = 'app2'

urlpatterns = [
    path("app2/",views.app2,name='app2'),
]