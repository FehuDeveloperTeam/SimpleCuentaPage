from django.shortcuts import render

# Create your views here.
def inicio(request):
    #data={"nombre":"Andrés","apellido":"Zurita"}
    return render(request, 'inicio/inicio.html')