from django.db import models

class CreatedModifiedAbstract(models.Model):
    created_at = models.DateTimeField(auto_now_add=true)
    modified_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True

