# MI-PROYECTO-BACKEND/projects/urls.py

from django.urls import path, include
from rest_framework_nested import routers # 1. Importamos el enrutador anidado
from .views import ProjectViewSet, ActivityViewSet # 2. Importamos la nueva vista

# Creamos el router principal para los proyectos
router = routers.SimpleRouter()
router.register(r'', ProjectViewSet, basename='project')

# 3. Creamos un router anidado para las actividades
#    Le decimos que anide 'activities' bajo la ruta de un proyecto específico
projects_router = routers.NestedSimpleRouter(router, r'', lookup='project')
projects_router.register(r'activities', ActivityViewSet, basename='project-activities')

# 4. Incluimos AMBAS rutas en nuestras urlpatterns
urlpatterns = [
    path('', include(router.urls)),
    path('', include(projects_router.urls)),
]