from rest_framework import serializers
class Dataset(serializers.Serializer):
    dates = serializers.CharField(max_length=100)
    speeds_mean = serializers.FloatField()
    date_for_chart = serializers.CharField()
    times = serializers.CharField()
