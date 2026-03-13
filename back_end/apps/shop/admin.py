from django.contrib import admin

from apps.shop.models import Category, Product

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug']
    prepopulated_fields = {'slug':('name',)}

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['name', 'description', 'price', 'available', 'slug', 'created_at', 'modified_at']
    list_filter = ['available', 'created_at', 'modified_at']
    list_editable = ['price', 'available']

    prepopulated_fields = {'slug': ('name',)}



