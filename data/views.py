from django.shortcuts import render
from django.http import JsonResponse #it is for django
from rest_framework.response import Response # it is for restframework
from rest_framework.decorators import api_view
from .utils import *
import json
from json import dumps 
import os

# Create your views here.

mean_file_path = ".\\datafolder\\IO109.d02.TS.table.mean"
csv_file_path = '.\\datafolder\\o_IO109.csv'
squall_text_path = '.\\static\\squall-text.txt'

# def MakeJson(request):

#     data_mean_list = get_mean_data(mean_file_path)
#     speed_mean = [item2['wind_speed_mean'] for item2 in data_mean_list]
#     temp_mean = [item2['temp_mean'] for item2 in data_mean_list]
#     date = read_csv_date(csv_file_path)
#     time = read_csv_time(csv_file_path)

#     alldata = []
#     for item_mean , date_list , time_list in zip(data_mean_list , date , time):
#         merged_item = {
#             'date': date_list,
#             'time': time_list, 
#             'wind_speed_mean': item_mean['wind_speed_mean'],
#             'wind_direction_mean': item_mean['wind_direction_mean'],
#             'temp_mean': item_mean['temp_mean'],
#         }
#         alldata.append(merged_item) 


#     date_for_chart = csv_date_for_chart(csv_file_path)
#     if os.path.exists(squall_text_path):
#         squall = squall_text(squall_text_path)
#     else:
#         squall=None    
    
    
#     context ={

#         'alldata': alldata,
#         'dates': date ,
#         'speeds_mean' : speed_mean,
#         'temp_mean' : temp_mean,
#         'date_for_chart' : date_for_chart,
#         'times' : time,
#         'squall' : squall,
        
#     }

#     return render(request, 'index.html', context)

######################## `only use restframework` #########################

@api_view(['GET','POST'])
def test(request):
    # number = request.GET.get("number") #query_params if user want to get
    myget = request.query_params.get("get") #query_params if user want to get
    mypost = request.data.get('post')  #if user POST something #user must set a key with `post` name and any value
    print(mypost)
    context={
        "name" : "Mobin",
        "get" : myget,
        "post" : mypost
    }
    return Response(context)

######################## `only use django` #########################

# def test(request):
#     context={
#         "name" : "Mobin"
#     }
#     return JsonResponse(context)

########################################################################
from .serializers import Dataset
def indexView(request):
    data_mean_list = get_mean_data(mean_file_path)
    speed_mean = [item2['wind_speed_mean'] for item2 in data_mean_list]
    temp_mean = [item2['temp_mean'] for item2 in data_mean_list]
    date = read_csv_date(csv_file_path)
    time = read_csv_time(csv_file_path)

    date_for_chart = csv_date_for_chart(csv_file_path)
    if os.path.exists(squall_text_path):
        squall = squall_text(squall_text_path)
    else:
        squall=None    

       
    dataserializer = Dataset(data_mean_list, many=True)
    # all_data_serializer = AllDataSerializer(alldata, many=True)


    context ={
        'dates': date ,
        'speeds_mean' : speed_mean,
        'temp_mean' : temp_mean,
        'date_for_chart' : date_for_chart,
        'times' : time,
        # 'squall' : squall,   
    }
    return render(request,"index.html" , context)
