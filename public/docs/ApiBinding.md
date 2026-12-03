# Javascript Ajax Techniques:

- Javascript can handle AJAX requests client side by using
  - XMLHttpRequest = Object
  - fetch() = Promise

  XMLHttpRequest;
  1.Create a request object
  var http = new XMLHttpRequest();
  2.Configure request
  http.open("method","url",async:boolean)
  3.Send request
  http.send();
  4.Execute request
  http.onreadystatechange = function(){}
  5.Check the request status and capture response
  1.initial
  2.Success
  3.Complete
  4.Ready

  if(http.readyState ===4){
  //http.responseText => convert into JSON using "JSON.parse()"
  }

# Issues with XMLHttpRequest

    - It is synchronous by default. you have to make it asynchronous explicitly.
    - It returns response in text format. It requires explicit conversions.
    - It is not good in error handling.
    - It is not safe as it has issues with XSRF,CORS,XSS
        cross Site Request Forgery[XSRF]
        Cross Origin Resource Sharing [CORS]
        Cross Site Scripting Attacks[XSS]

# Javascript fetch() API:

    - Fetch is promise based function
    - It is async by default
    - It uses XMLHttpRequest object implicity.
    - It is better in error handling.

        Sytnax:
            fetch(url)
            .then(function(response){

            }
            .catch(function(error){

            }
            .finally(function(){})))

# Issues with Fetch:

    - It is a DOM method.
    - It is not good directly for virtual DOM.
    - It returns every response in ninary format.
    - Explicit conversions are required.
    - Binary conversions can be blocked by firewalls.
    - Not very good in security like CORS,XSRF,XSS etc...

# React 3rd party libraries for handling AJAX Requests

    - React can use various 3rd party libraries for handling AJAX requests
    - axios, whatwg-fetch, jQuery Ajax [jquery-native] etc.

# Axios for React

    - It uses XMLHttpRequest.
    - It is a virtual DOM library.
    - It is promise based library.
    - It is async by default
    - It returns data in native format.
    - Explicit conversions not required.
    - It is good in error handling.
    - It is good in security like CORS,XSRF,XSS etc.
    - It can cancel requests.
    - It can handle multiple requests simaltaneously at the same time.

    - install axios for your project => npm install axios --save
    - import axios into component => import axios from "axios"
    - Configure axios requests
        axios.get(),axios.post(),axios.put(),axios.patch(),axios.delete()

        Syntax:
            axios.get("Url").then(function(response){response.data, status,statusCOde etc.})
            .catch(function(error){}).finally(function(){})
