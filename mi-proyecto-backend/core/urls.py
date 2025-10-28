# MI-PROYECTO-BACKEND/core/urls.py

from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),

    # --- Rutas de Autenticación (sin cambios) ---
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # --- Rutas de tus Aplicaciones (CORREGIDO) ---
    # Cada aplicación tiene su propia ruta base.
    path('api/projects/', include('projects.urls')),
    path('api/users/', include('users.urls')),
]
