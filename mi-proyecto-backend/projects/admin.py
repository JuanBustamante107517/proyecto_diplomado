from django.contrib import admin
from .models import Project # Importamos nuestro modelo Project

# Registramos el modelo para que aparezca en el panel de administrador
admin.site.register(Project)