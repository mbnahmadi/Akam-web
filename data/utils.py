from datetime import datetime
import pandas as pd
import csv
import os


def get_obserevation_data(file_name):
    data = pd.read_csv(file_name, skiprows=0, usecols=range(1, 5))

    data.columns = ['date', 'wind_speed_observation', 'wind_direction_observation', 'temp_observation']

    dict_list = []
    for index, row in data.iterrows():
        dict_item = {
        'date': row['date'],
        'wind_speed_observation': round(row['wind_speed_observation'], 1),
        'wind_direction_observation': round(row['wind_direction_observation'], 1),
        'temp_observation': int(row['temp_observation'])
        }
        dict_list.append(dict_item)
    #print("observation datas" , dict_list)
    return dict_list
    # with open(file_name, 'r') as file:
    #     lines = file.readlines()

    # selected_data = []
    # row_lists = []

    # column_1 = []
    # column_2 = []
    # column_5 = []
    # column_8 = []

    # counter = 0

    # for line in lines:
    #     counter += 1
    #     if counter in range(2, 145, 6):
    #         selected_data.append(lines[counter - 1].strip())

    # for data in selected_data:
    #     parts = data.split(",")
    #     column_1.append(parts[0])
    #     column_2.append(parts[1])
    #     column_5.append(parts[4])
    #     column_8.append(parts[7])

    # columns = [column_1, column_2, column_5, column_8]
    # combined_columns = zip(*columns)

    # for row in combined_columns:
    #     row_str = ",".join(row)
    #     row_lists.append(row_str)



def get_mean_data(file_path):
    columns_to_read = [1, 3, 4]  # temp, speed(knots), direction

    data = []
    index = find_index_by_datetime('./datafolder/o_IO109.csv')

    with open(file_path, 'r') as file:
        line_counter = 0  
        for line in file:
            line_counter += 1

            if line_counter < index:
                continue

            if line_counter > index+24:
                break

            columns = line.split()
            selected_columns = [columns[i] for i in columns_to_read]
            data.append(selected_columns)

        result_dict_list = []

        for item in data:
            temp, speed, dir = item
            result_dict_list.append({'temp_mean': float(temp),
                                    'wind_speed_mean': round(float(speed), 1),
                                    'wind_direction_mean': round(float(dir), 1)})

    return result_dict_list



def csv_date_for_chart(file_name):
    df = pd.read_csv(file_name , delimiter=',', skiprows=1)
    df = df.drop(0)
    tt= df['date']
    date=tt[14]
    date = datetime.strptime(date, '%Y%m%d').date()
    formatted_date = datetime.strftime(date , '%a %d-%b')
    return formatted_date


def datestring(input_file):
    with open(input_file, 'r') as f:
        last_line = f.readlines()[-1].rstrip("\n")
        return last_line



def find_index_by_datetime(csv_file):
    target_datetime = datestring("./datafolder/DateString.txt")
    df = pd.read_csv(csv_file, delimiter=',', skiprows=1)
    df = df.drop(0) 
    datetime_pd_list = []
    for index , row in df.iterrows():
        time_str = row['time'][0:2]
        datetime_pd = row['date'] + time_str
        datetime_pd_list.append(datetime_pd)
    for index , item in enumerate(datetime_pd_list):
        if (item == target_datetime):
            #print(index)
            return  index
       
        # datetime_pd_list.append(datetime_pd)
    # for i in datetime_pd_list:  
    #     print(type(i))
        # if (i == target_datetime):
        #     print('hi')
    #print(datetime_pd_list)    
       


def read_csv_date(file_name):
    df = pd.read_csv(file_name , delimiter=',', skiprows=1)
    df = df.drop(0)
    index = find_index_by_datetime('./datafolder/o_IO109.csv')
    #print(type(index))
    t = df['date'][ index : index+24]
    date_list = t.tolist()
    date_format = []

    for date in date_list:
        date_object = datetime.strptime(date, '%Y%m%d').date()
        date_object = datetime.strftime(date_object, '%Y-%m-%d')
        date_format.append(date_object)
    return date_format




def read_csv_time(file_name):
    df = pd.read_csv(file_name , delimiter=',', skiprows=1)
    df = df.drop(0)
    index = find_index_by_datetime('./datafolder/o_IO109.csv')
    df['time'] = df['time'].apply(lambda x: x[:2])
    t = df['time'][index : index+23]
    time_list = t.tolist()

    return time_list   


def is_file_empty(file_path):
    return os.path.getsize(file_path) == 0





def squall_text(text_file):    
    with open(text_file,'r') as file:
        color = file.readline().strip()
        Date = file.readline().strip()
        point = file.readline().strip()
        place = file.readline().strip()
        speed1 = file.readline().strip()
        speed2 = file.readline().strip()
        time1 = file.readline().strip()
        time2 = file.readline().strip()
        # date_string = file.readline(9)

    date_object = datetime.strptime(Date, "%B %dth %Y")
    formatted_date = date_object.strftime("%A %m/%d/%Y")

    current_time = datetime.now().strftime("%H:%M")
    if current_time == time2:
        os.remove(text_file)

    return{
        'color': color,
        'Date_squall': Date ,
        'point' : point,
        'place' : place,
        'speed1' : speed1,
        'speed2' : speed2,
        'time1':time1,
        'time2':time2,
        'formatted_date_squall' : formatted_date,
    }


        