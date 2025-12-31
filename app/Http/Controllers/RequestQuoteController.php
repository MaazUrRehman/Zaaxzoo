<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\RequestQuoteMail;

class RequestQuoteController extends Controller
{
    function sendProductRequestQuote(Request $request){
        
        $to="maazurrehman468@gmail.com";

        $validated = $request->validate([
            'fromEmail' => 'required|email',
            'telephone' => 'required|numeric',
            'productName' => 'required|string|max:255',
            'brandName' => 'required|string|max:255',
            'modelNo' => 'required|string|max:255',
            'PN' => 'required|string|max:255',
            'origin' => 'required|string|max:255',
            'moq' => 'required|integer',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        
        Mail::to($to)->send(new RequestQuoteMail($validated));
        return back()->with('success', 'Quote request sent successfully!');
    }

    function sendDirectRequestQuote(Request $request){
        
        $to="support@zaaxzoo.com";

        $validated = $request->validate([
            'fromEmail' => 'required|email',
            'telephone' => 'required|numeric',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        
        Mail::to($to)->send(new RequestQuoteMail($validated));
        return back()->with('success', 'Quote request sent successfully!');
    }
}
