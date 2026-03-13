from django.urls import path, include
from rest_framework.routers import DefaultRouter

from apps.cart.views import CartView
from apps.shop.views import ProductView

router = DefaultRouter()

router.register(r'products', ProductView)

urlpatterns = [
    path('cart/', CartView.as_view()),
    path('', include(router.urls))
]