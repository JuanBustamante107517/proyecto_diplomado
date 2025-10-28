# MI-PROYECTO-BACKEND/projects/views.py

from rest_framework import viewsets, permissions
from .models import Project, Activity # 1. Importamos el nuevo modelo
from .serializers import ProjectSerializer, ActivitySerializer # 2. Importamos el nuevo serializador

# Esta vista no cambia
class ProjectViewSet(viewsets.ModelViewSet):
    serializer_class = ProjectSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Project.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

# --- ¡NUEVA VISTA AQUÍ! ---
class ActivityViewSet(viewsets.ModelViewSet):
    """
    API endpoint para las Actividades de un Proyecto.
    """
    serializer_class = ActivitySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # 3. Filtramos las actividades para que solo devuelva
        #    aquellas que pertenecen al proyecto especificado en la URL.
        project_pk = self.kwargs['project_pk']
        return Activity.objects.filter(project_id=project_pk)

    def perform_create(self, serializer):
        # 4. Al crear una actividad, la asignamos automáticamente
        #    al proyecto correcto, tomándolo de la URL.
        project_pk = self.kwargs['project_pk']
        project = Project.objects.get(pk=project_pk)
        serializer.save(project=project)