# Create your views here.

from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Cliente
from .serializers import ClienteSerializer


class ClienteViewSet(viewsets.ModelViewSet):
    queryset = Cliente.objects.all()
    serializer_class = ClienteSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=['get'])
    def estatisticas(self, request):
        clientes = self.get_queryset()
        total = clientes.count()
        ativos = clientes.filter(ativo=True).count()
        return Response({
            "total": total,
            "ativos": ativos,
            "inativos": total - ativos,
        })