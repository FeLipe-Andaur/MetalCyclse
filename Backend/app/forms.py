from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from django.utils import timezone

from .models import Cliente


class RegistroClienteForm(forms.ModelForm):
    contraseña = forms.CharField(label="Contraseña", widget=forms.PasswordInput, strip=False)

    class Meta:
        model = Cliente
        fields = ("nombre", "fecha_nacimiento", "telefono", "direccion", "email")
        widgets = {"fecha_nacimiento": forms.DateInput(attrs={"type": "date"})}

    def clean_email(self):
        email = self.cleaned_data["email"].lower()
        if len(email) > 150:
            raise forms.ValidationError("Usa un correo de hasta 150 caracteres.")
        if (get_user_model().objects.filter(username__iexact=email).exists()
                or Cliente.objects.filter(email__iexact=email).exists()):
            raise forms.ValidationError("Este correo ya tiene una cuenta.")
        return email

    def clean_fecha_nacimiento(self):
        fecha = self.cleaned_data["fecha_nacimiento"]
        if fecha > timezone.localdate():
            raise forms.ValidationError("La fecha no puede estar en el futuro.")
        return fecha

    def clean(self):
        datos = super().clean()
        if "contraseña" in datos and "email" in datos:
            usuario = get_user_model()(username=datos["email"], email=datos["email"])
            try:
                validate_password(datos["contraseña"], usuario)
            except forms.ValidationError as error:
                self.add_error("contraseña", error)
        return datos

    @transaction.atomic
    def registrar(self):
        # La cuenta y el perfil se guardan juntos para evitar registros incompletos.
        cliente = super().save(commit=False)
        cliente.usuario = get_user_model().objects.create_user(
            username=cliente.email,
            email=cliente.email,
            password=self.cleaned_data["contraseña"],
        )
        cliente.save()
        return cliente.usuario
