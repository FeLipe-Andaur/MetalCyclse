from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.db import IntegrityError
from django.shortcuts import redirect, render
from django.views.decorators.http import require_POST, require_safe

from administrador.models import Producto

from .forms import RegistroClienteForm


def registro_cliente(request):
    formulario = RegistroClienteForm(request.POST if request.method == "POST" else None)
    if request.method == "POST" and formulario.is_valid():
        try:
            usuario = formulario.registrar()
        except IntegrityError:
            formulario.add_error("email", "No fue posible registrar este correo.")
        else:
            login(request, usuario)
            messages.success(request, "Tu cuenta se creó correctamente.")
            return redirect("home")
    return render(request, "app/Formulario.html", {"formulario": formulario})


@require_POST
def login_view(request):
    correo = request.POST.get("email", "").strip().lower()
    usuario = authenticate(request, username=correo, password=request.POST.get("contraseña"))
    if usuario is None:
        messages.error(request, "El correo o la contraseña son incorrectos.")
    else:
        login(request, usuario)
    return redirect("home")


@require_POST
def logout_view(request):
    logout(request)
    return redirect("home")


@require_safe
def home(request):
    return render(request, "app/home.html")


def MotoAdventure(request):
    productos = Producto.objects.filter(modelo__tipo__nombre="Moto Adventure")
    return render(request, "app/MotoAdventure.html", {"productos": productos})


def MotoCompeticion(request):
    productos = Producto.objects.filter(modelo__tipo__nombre="Moto Competición")
    return render(request, "app/MotoCompeticion.html", {"productos": productos})


def MotoDeportiva(request):
    productos = Producto.objects.filter(modelo__tipo__nombre="Moto Deportiva")
    return render(request, "app/MotoDeportiva.html", {"productos": productos})


def MotoScooter(request):
    productos = Producto.objects.filter(modelo__tipo__nombre="Moto Scooter")
    return render(request, "app/MotoScooter.html", {"productos": productos})


def MotoTouring(request):
    productos = Producto.objects.filter(modelo__tipo__nombre="Moto Touring")
    return render(request, "app/MotoTouring.html", {"productos": productos})


def MotoUrbana(request):
    productos = Producto.objects.filter(modelo__tipo__nombre="Moto Urbana")
    return render(request, "app/MotoUrbana.html", {"productos": productos})
