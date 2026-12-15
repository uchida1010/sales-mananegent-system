<?php

namespace App\Http\Controllers;

use App\Http\Requests\CustomerContactIndexRequest;
use App\Http\Requests\CustomerContactStoreRequest;
use App\Http\Requests\CustomerUpdateRequest;
use App\Http\Resources\CustomerContactResource;
use App\Models\CustomerContact;
use App\Services\CustomerContactService;

class CustomerContactController extends Controller
{
    private CustomerContactService $service;

    public function __construct(CustomerContactService $service)
    {
        $this->service = $service;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(CustomerContactIndexRequest $request)
    {
        $query = CustomerContact::with([
            'customer',
        ]);

        if ($request->filled('keyword')) {
            $keyword = $request->keyword;

            $query->where(function ($q) use ($keyword) {
                $q->where('name', 'like', "%{$keyword}%")
                    ->orWhere('name_kana', 'like', "%{$keyword}%");
            });
        }

        if ($request->filled('id')) {
            $id = $request->id;

            $query->where('id', $id);
        }

        if ($request->filled('customerName')) {
            $customerName = $request->customerName;

            $query->whereHas('customer', function ($q) use ($customerName) {
                $q->where('name', 'like', "%{$customerName}%")
                    ->orWhere('name_kana', 'like', "%{$customerName}%");
            });
        }

        if ($request->filled('email')) {
            $email = $request->email;

            $query->where('email', 'like', "%{$email}%");
        }

        if ($request->filled('telMobile')) {
            $telMobile = $request->telMobile;

            $query->where(function ($q) use ($telMobile) {
                $q->where('tel', 'like', "%{$telMobile}%")
                    ->orWhere('mobile', 'like', "%{$telMobile}%");
            });
        }

        if ($request->boolean('activeOnly')) {
            $query->where('is_active', true);
        }

        return CustomerContactResource::collection($query->paginate(20));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CustomerContactStoreRequest $request)
    {

        $customerContact = $this->service->create($request->validated());

        return (new CustomerContactResource($customerContact))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Display the specified resource.
     */
    public function show() {}

    /**
     * Update the specified resource in storage.
     */
    public function update(CustomerUpdateRequest $request) {}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy() {}
}
