const data2 = [
    [4.9, 246],
    [4.1, 242],
    [3.2, 262],
    [1.5, 284],
    [1.1, 294],
    [0.4, 192],
    [0.2, 30],
    [1.1, 110],
    [1.4, 112],
    [2.1, 132],
    [1.6, 134],
    [1.5, 128],
    [0.7, 91],
    [0.7, 275],
    [0.6, 341],
    [4.5, 236],
    [4.9, 241],
    [3.4, 234],
    [0.7, 260],
    [1.1, 274],
    [0.9, 327],
    [0.5, 336],
    [0.4, 331],
    [1.4, 157]
];
const data3 = [
    [5.9],
    [5.1],
    [5.2],
    [5.5],
    [5.1],
    [1],
    [2],
    [2.1],
    [3.4],
    [4.1],
    [2.6],
    [4.5],
    [6.7],
    [5.7],
    [4.6],
    [5.6],
    [6.9],
    [5.4],
    [4.7],
    [4.1],
    [5.9],
    [4.5],
    [3.4],
    [2.4]
];

Highcharts.chart('container2', {

    chart: {
        backgroundColor: 'rgba(0,0,0,0.0)' // Set the background color of the chart here
    },
    // title: {
    //     text: 'Wind Speed',
    //     align: 'left'
    // },

    title: {
        text: ''
    },
    subtitle: {
        text: 'Latitude: 25.58 ' +
        'Longitude: 63.74',
        align: 'right'    ,
        style:{
            color: '#FC5100'
        }        
    },

    xAxis: {
        type: 'datetime',
        offset: 40 , //فاصله چارت و دایرکشن
        labels: {
            style: {
                color: 'white'
            }
        },
        crosshair: true,
    },

    yAxis: {
        gridLineColor: 'white',
        gridLineWidth: 0.5,
        title: {
            text: 'Wave height (ft)',
            style: {
                fontSize: '16px',
                color: '#D3D3D3'
            }
        },
        labels: {
            style: {
                color: 'white'
            }
        },
        
    },
    legend: {
        itemStyle: {
            color: '#D3D3D3',
            fontWeight: 100
        }
    },


    plotOptions: {
        series: {
            pointStart: Date.UTC(2024, 7, 2),
            pointInterval: 36e5
        }
    },

    series: [{
        type: 'windbarb',
        data: data2,
        name: 'Hs',
        color: Highcharts.getOptions().colors[3],  //تغییر رنگ دایرکشن ها
        showInLegend: false,
        tooltip: {
            valueSuffix: '',
            style: {
                color: 'white' // Change the color of the tooltip text to white
            }
        },

    }, 
    {
        type: 'area',
        keys: ['y'], // wind direction is not used here
        data: data2,
        color: Highcharts.getOptions().colors[2], //رنگ نمودار خطی
        fillColor: {
            linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
            stops: [
                [0, Highcharts.getOptions().colors[2]],
                [
                    1,
                    Highcharts.color(Highcharts.getOptions().colors[4])
                        .setOpacity(0.25).get()
                ]
            ]
        },
        name: 'Hs',
        tooltip: {
            valueSuffix: 'ft'
        },
        states: {
            inactive: {
                opacity: 1
            }
        },
        
        
    },
    {
        type: 'area',
        keys: ['y'], // wind direction is not used here
        data: data3,
        color: Highcharts.getOptions().colors[3], //رنگ نمودار خطی
        fillColor: {
            linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
            stops: [
                [0, Highcharts.getOptions().colors[3]],
                [
                    1,
                    Highcharts.color(Highcharts.getOptions().colors[4])
                        .setOpacity(0.25).get()
                ]
            ]
        },
        name: 'Hmax',
        tooltip: {
            valueSuffix: 'ft'
        },
        states: {
            inactive: {
                opacity: 1
            }
        },
        
        
    }]

});



// document.addEventListener('DOMContentLoaded', function () {
    
//     const chart = Highcharts.chart('container', {

//         xAxis: {
//             type: 'datetime',
            
//         },
//         series: [{
//             data: [29.9, 71.5, 106.4, 129.2, 144.0, 176.0, 135.6, 148.5, 216.4, 194.1, 95.6, 54.4],
//             pointStart: Date.UTC(2010, 0, 1),
//             pointInterval: 3600 * 1000 // one hour
//         }]
//     });
// });
// Highcharts.setOptions({
    
//     title: {
//         text: 'Wind Speed'
//     },
//     subtitle: {
//         text: 'Latitude:28.9  Longitude:68.45'
//     },
//     chart: {
//         // zoomType: 'x',           //////////////////////////check it later
//         backgroundColor: {
//             linearGradient: [0, 0, 500, 500],
//             stops: [
//                 [0, 'red'],
//                 [1, 'yellow']
//             ]
//         },
//         borderWidth: 2,
//         plotBackgroundColor: 'rgba(1, 255, 255, .9)',
//         plotShadow: true,
//         plotBorderWidth: 1,
       
//     },
//     yAxis: {
//         labels: {
//             formatter: function() {
//                 return this.value + ' %';
//             }
//         },
//         scrollbar: {
//             enabled: true
//         },
//     },
//     // xAxis: {
//     //     crosshair: true,
        
//     // },
//     // // Enable for y-axis
//     // yAxis: {
//     //     crosshair: true
//     // }
// });