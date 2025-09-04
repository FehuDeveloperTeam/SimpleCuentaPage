from django.shortcuts import render

# Create your views here.
def app2 (request):
    #data={"nombre":"Andrés","apellido":"Zurita"}
    return render(request, 'app2/app2.html')