import re
from rest_framework import serializers
from .models import Cliente

class ClienteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cliente
        fields = ['id', 'nome', 'email', 'telefone', 'endereco', 'cidade', 'estado', 'ativo', 'data_criacao']
        read_only_fields = ['data_criacao']
        
    def validate_telefone(self, value):
        if not value:
            return value
        # Validar de formato de telefone: apenas números, 10 ou 11 dígitos
        if not re.match(r'^\d{10,11}$', value):
            raise serializers.ValidationError("O telefone deve conter apenas números e ter 10 ou 11 dígitos.")
        return value

    def validate_email(self, value):
        if not value:
            return value
        # Validação de formato de email
        if not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', value):
            raise serializers.ValidationError("O email deve ser um endereço de email válido.")
        return value
    
    def validate_estado(self, value):
        if not value:
            return value
        # Validar que o estado seja composto por 2 letras maiúsculas
        if not re.match(r'^[A-Z]{2}$', value):
            raise serializers.ValidationError("O estado deve ser composto por 2 letras maiúsculas (ex: 'MG').")
        return value.upper()