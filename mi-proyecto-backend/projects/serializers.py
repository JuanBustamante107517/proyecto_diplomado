# MI-PROYECTO-BACKEND/projects/serializers.py

from rest_framework import serializers
from .models import Project, Activity # Importamos AMBOS modelos

# Este serializador ya lo teníamos, se encarga de los Proyectos.
class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = ['id', 'title', 'description', 'start_date', 'end_date', 'owner']
        read_only_fields = ['owner']


# --- SERIALIZADOR PARA LAS ACTIVIDADES (CORREGIDO) ---
class ActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        # ¡LA CORRECCIÓN ESTÁ AQUÍ! Añadimos 'entregables' a la lista.
        fields = ['id', 'name', 'description', 'entregables', 'start_date', 'end_date', 'project']
        
        # El campo 'project' será de solo lectura en la API,
        # porque lo asignaremos automáticamente a partir de la URL.
        read_only_fields = ['project']