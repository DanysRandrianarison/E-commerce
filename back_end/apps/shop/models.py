from tkinter.constants import CASCADE

from django.db import models

from apps.core.absrtracts.models import CreatedModifiedAbstract


class Category(CreatedModifiedAbstract):
    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200)
    class Meta:
        ordering = ['name']
        indexes = [
             models.Index(fields=['name'])
        ]
        verbose_name = 'category'
        verbose_name_plural = 'categories'

    def __str__(self):
        return self.name

class Product(CreatedModifiedAbstract):
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="products")
    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField(blank=True)
    image = models.ImageField(blank=True, upload_to='products/')
    available = models.BooleanField(default=True)

    class Meta:
        ordering = ['name']
        indexes = [
            models.Index(fields=['id','slug']),
            models.Index(fields=['name']),
            models.Index(fields=['-created-at'])
        ]
    def __str__(self):
        return self.name
