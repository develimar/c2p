from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from clientes.models import Cliente

class Command(BaseCommand):
    help = 'Seed para testes de clientes'

    def handle(self, *args, **kwargs):
        #Criar usuario padrao de teste
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@example.com', 'admin123')
            self.stdout.write(self.style.SUCCESS('Usuário admin/admin123 criado'))


        # Criar clientes de exemplo
        clientes = [
            ('João Silva', 'joao@example.com', '31999990001', 'Belo Horizonte', 'MG'),
            ('Maria Souza', 'maria@example.com', '31999990002', 'Contagem', 'MG'),
            ('Pedro Santos', 'pedro@example.com', '11999990003', 'São Paulo', 'SP'),
            ('Ana Costa', 'ana@example.com', '21999990004', 'Rio de Janeiro', 'RJ'),
            ('Lucas Lima', 'lucas@example.com', '41999990005', 'Curitiba', 'PR'),
            ('Júlia Alves', 'julia@example.com', '51999990006', 'Porto Alegre', 'RS'),
            ('Rafael Pereira', 'rafael@example.com', '71999990007', 'Salvador', 'BA'),
            ('Camila Rocha', 'camila@example.com', '81999990008', 'Recife', 'PE'),
            ('Bruno Martins', 'bruno@example.com', '85999990009', 'Fortaleza', 'CE'),
            ('Fernanda Dias', 'fernanda@example.com', '61999990010', 'Brasília', 'DF'),
            ('Gabriel Nunes', 'gabriel@example.com', '62999990011', 'Goiânia', 'GO'),
            ('Beatriz Melo', 'beatriz@example.com', '92999990012', 'Manaus', 'AM'),
            ('Thiago Ribeiro', 'thiago@example.com', '91999990013', 'Belém', 'PA'),
            ('Larissa Castro', 'larissa@example.com', '48999990014', 'Florianópolis', 'SC'),
            ('Diego Cardoso', 'diego@example.com', '27999990015', 'Vitória', 'ES'),
        ]
        for nome, email, telefone, cidade, estado in clientes:
            Cliente.objects.update_or_create(
                email=email,
                defaults={
                    'nome': nome,
                    'telefone': telefone,
                    'cidade': cidade,
                    'estado': estado,
                    'ativo': True,
                }
            )
        self.stdout.write(self.style.SUCCESS(f'{len(clientes)} Clientes de exemplo criados com sucesso!'))