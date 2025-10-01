const express  = require('express');

const app      = express();
 

const path = require('path');
 

const SerialPort = require('serialport').SerialPort;

const sp = new SerialPort( {

  path:'COM4',

  baudRate: 115200
});

 

const port = 3000;
 

app.get('/init',function(req,res)

{

	sp.write('i\n\r', function(err){

		if (err) {

            return console.log('Error on write: ', err.message);

        }

        console.log('init');

		res.writeHead(200, {'Content-Type': 'text/plain'});

		res.end('\r');

	});

});

 

app.get('/up',function(req,res)

{

	sp.write('w\n\r', function(err){

		if (err) {

            return console.log('Error on write: ', err.message);

        }

        console.log('up');

		res.writeHead(200, {'Content-Type': 'text/plain'});

		res.end('\r');

	});

});

 

app.get('/down',function(req,res)

{

	sp.write('s\n\r', function(err){

		if (err) {

            return console.log('Error on write: ', err.message);

        }

        console.log('down');

		res.writeHead(200, {'Content-Type': 'text/plain'});

		res.end('\r');

	}); 

});


app.get('/left',function(req,res)

{

	sp.write('w\n\r', function(err){

		if (err) {

            return console.log('Error on write: ', err.message);

        }

        console.log('left');

		res.writeHead(200, {'Content-Type': 'text/plain'});

		res.end('\r');

	});

});

 

app.get('/right',function(req,res)

{

	sp.write('s\n\r', function(err){

		if (err) {

            return console.log('Error on write: ', err.message);

        }

        console.log('right');

		res.writeHead(200, {'Content-Type': 'text/plain'});

		res.end('\r');

	}); 

});
 

app.use(express.static(__dirname + '/public'));

 

app.listen(port, function() {

    console.log('listening on *:' + port);

});
