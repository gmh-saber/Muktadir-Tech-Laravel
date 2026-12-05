<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlockedDevice;
use App\Models\BlockedIp;
use App\Models\BlockedPhone;
use App\Models\Order;
use App\Models\Setting;
use App\Services\FraudGuardFactory;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FakeOrderGuardController extends Controller
{
    public function index()
    {
        $settings = Setting::pluck('value', 'key');

        $stats = [
            'blocked_ips'     => BlockedIp::count(),
            'blocked_devices' => BlockedDevice::count(),
            'blocked_phones'  => BlockedPhone::count(),
            'total_orders'    => Order::count(),
            'pending_orders'  => Order::where('status', 'pending')->count(),
        ];

        $recentBlockedOrders = Order::whereIn('ip_address', BlockedIp::pluck('ip_address'))
            ->orWhereIn('device_hash', BlockedDevice::pluck('device_hash'))
            ->orWhereIn('customer_phone', BlockedPhone::pluck('phone'))
            ->latest('id')
            ->limit(5)
            ->get(['id', 'order_number', 'customer_name', 'customer_phone', 'ip_address', 'status', 'created_at']);

        return Inertia::render('Admin/FakeOrderGuard/Index', compact('settings', 'stats', 'recentBlockedOrders'));
    }

    /**
     * Manual Fraud Guard phone check — called from the admin UI.
     */
    public function checkPhone(Request $request)
    {
        $request->validate([
            'phone'    => ['required', 'string', 'max:20'],
            'provider' => ['nullable', 'string', 'in:bdcourier,steadfast'],
        ]);

        $provider = $request->input('provider') ?: null;

        if (! FraudGuardFactory::isConfigured($provider)) {
            $active = $provider ?? FraudGuardFactory::activeProvider();
            $msg = $active === 'steadfast'
                ? 'Steadfast API credentials are not configured in Courier APIs settings.'
                : 'BD Courier API key is not configured.';

            return response()->json(['error' => $msg], 422);
        }

        $guard  = FraudGuardFactory::make($provider);
        $result = $guard instanceof \App\Services\SteadfastFraudGuardService
            ? $guard->check($request->input('phone'), fresh: true)
            : $guard->check($request->input('phone'));

        if (! $result) {
            return response()->json(['error' => 'Could not reach Fraud API. Check your configuration or try again.'], 422);
        }

        if (isset($result['error'])) {
            return response()->json(['error' => $result['error']], (int) ($result['http_status'] ?? 429));
        }

        return response()->json($guard->normalizeForFrontend($result));
    }
}
