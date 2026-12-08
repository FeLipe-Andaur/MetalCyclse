from django.conf import settings
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.db import migrations, models
from django.db.models import deletion


def preparar_cuentas(apps, schema_editor):
    Cliente = apps.get_model("app", "Cliente")
    Usuario = apps.get_model(*settings.AUTH_USER_MODEL.split("."))
    alias = schema_editor.connection.alias
    for cliente in Cliente.objects.using(alias).order_by("pk").iterator():
        correo = cliente.email.strip().lower()
        try:
            validate_email(correo)
        except ValidationError:
            continue
        if len(correo) > 150 or Cliente.objects.using(alias).filter(email__iexact=correo).count() != 1:
            continue
        if Usuario.objects.using(alias).filter(username__iexact=correo).exists():
            continue
        # Las contraseñas anteriores quedaron expuestas y deben restablecerse.
        usuario = Usuario.objects.using(alias).create(username=correo, email=correo, password="!")
        cliente.usuario_id = usuario.pk
        cliente.save(using=alias, update_fields=["usuario"])


class Migration(migrations.Migration):
    dependencies = [
        ("app", "0008_alter_cliente_email_alter_cliente_table"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="cliente",
            name="usuario",
            field=models.OneToOneField(
                blank=True, null=True, on_delete=deletion.CASCADE, to=settings.AUTH_USER_MODEL
            ),
        ),
        migrations.RunPython(preparar_cuentas),
        migrations.RemoveField(model_name="cliente", name="contraseña"),
    ]
