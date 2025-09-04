from django.shortcuts import render

# Create your views here.
def app3(request):
    #data={"nombre":"Andrés","apellido":"Zurita"}
    return render(request, 'app3/app3.html')