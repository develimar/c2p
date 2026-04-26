from django.contrib import admin
from django.apps import apps

from .models import Cliente


@admin.register(Cliente)
class ClienteAdmin(admin.ModelAdmin):
    list_display = ('nome', 'email', 'telefone', 'cidade', 'estado', 'ativo', 'data_criacao')
    list_display_links = ('nome', 'email')
    search_fields = ('nome', 'email', 'telefone', 'cidade')
    list_editable = ('ativo',)
    list_per_page = 20
    ordering = ('-data_criacao',)
    date_hierarchy = 'data_criacao'
    readonly_fields = ('data_criacao', 'data_atualizacao')

    fieldsets = (
        ('Dados pessoais', {
            'fields': ('nome', 'email', 'telefone', 'ativo'),
        }),
        ('Endereço', {
            'fields': ('endereco', 'cidade', 'estado'),
        }),
        ('Auditoria', {
            'fields': ('data_criacao', 'data_atualizacao'),
            'classes': ('collapse',),
        }),
    )

    actions = ['ativar_clientes', 'desativar_clientes']

    @admin.action(description='Ativar clientes selecionados')
    def ativar_clientes(self, request, queryset):
        atualizados = queryset.update(ativo=True)
        self.message_user(request, f'{atualizados} cliente(s) ativado(s).')

    @admin.action(description='Desativar clientes selecionados')
    def desativar_clientes(self, request, queryset):
        atualizados = queryset.update(ativo=False)
        self.message_user(request, f'{atualizados} cliente(s) desativado(s).')


# Mostra contagem ao lado do nome de cada modelo no index do admin
_original_get_app_list = admin.site.get_app_list


def get_app_list_with_counts(request, app_label=None):
    app_list = _original_get_app_list(request, app_label) if app_label else _original_get_app_list(request)
    for app in app_list:
        for model in app['models']:
            try:
                Model = apps.get_model(app['app_label'], model['object_name'])
                count = Model.objects.count()
                model['name'] = f"{model['name']} ({count})"
            except Exception:
                pass
    return app_list


admin.site.get_app_list = get_app_list_with_counts

