from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.cart.cart import Cart


class CartView(APIView):
    def get(self, request):
        cart = Cart(request)
        return  Response(cart.get_items())

    def post(self,request):
        cart = Cart(request)
        product_id = request.data.get('product_id')
        quantity = request.data.get('quantity',1)
        cart.add(product_id, quantity)
        return Response({'message':'Added to cart'})

    def delete(self, request):
        cart = Cart(request)
        product_id = request.data.get('product_id')
        cart.remove(product_id)
        return  Response({'message':'Removed'})
