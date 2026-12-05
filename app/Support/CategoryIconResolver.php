<?php

namespace App\Support;

use App\Models\Category;
use Illuminate\Support\Facades\DB;

class CategoryIconResolver
{
    /**
     * Keyword-ordered emoji rules (most specific phrases before broad ones).
     * Keep emojis to 1–2 code points so they respect the validation limit (max:16).
     *
     * @var array<int, array{0: string, 1: string}>
     */
    private const KEYWORD_RULES = [
        // Test/sample markers & compound categories first
        ['\btest\b|\bsample\b|clearanc|not list', '🏷️'],
        ['blood|glucose|medical|thermometer|oximeter|first aid|medicine|pharmacy|health monitor|healthcare', '🩺'],
        ['toothbrush|oral care|toothpaste|dental', '🪥'],
        ['car camera|dashcam|security camera|cctv|surveillance', '📹'],
        ['desk organiser|desk organizer|school & office|stationery|writing & correction|eraser|\bpen\b|\bpens\b|pencil|paper product|art suppl|craft suppl|packaging|religious item', '✏️'],
        ['coffee|\btea\b|\bteas\b|espresso|frother|kettle', '☕'],
        ['multi cooker|multicooker|rice cooker|pressure cooker|air fryer|food processor|blender|mixer|toaster|oven|microwave', '🍳'],
        ['\bfan\b|\bfans\b|fan parts|air conditioner|cooling & heating|\bac\b|heater|cooler', '❄️'],
        ['webcam|dslr|mirrorless|camcorder|instant camera|point & shoot|\bbridge\b|camera', '📷'],
        ['drone|quadcopter', '🛸'],

        // Audio, TV, gaming, watches, phones, computers
        ['television|tv accessories|tv,|\btv\b', '📺'],
        ['earbud|headphone|headset|audio|speaker|microphone|soundbar|mp3|mp4', '🎧'],
        ['\bgaming\b|\bconsole\b|playstation|xbox|nintendo|gamepad|joystick', '🎮'],
        ['wearable|smartwatch|smart watch|\bwatch\b|\bwatches\b', '⌚'],
        ['sunglass|eyewear|glasses', '🕶️'],
        ['jewel|\bring\b|\brings\b|necklace|bracelet|earring', '💍'],
        ['adapter|converter|usb hub|\bcable\b|\bcables\b|connector|\bwire\b|\bcord\b', '🔌'],
        ['\bvideo\b|projector', '📺'],
        ['smart phone|smartphone|feature phone|landline|pre-owned phone|mobile|tablet|\bphone\b|\bphones\b', '📱'],
        ['laptop|notebook|macbook', '💻'],
        ['\bmouse\b|\bmice\b|keyboard', '🖱️'],
        ['printer|scanner|toner|cartridge|\bink\b', '🖨️'],
        ['storage|\bssd\b|hard drive|flash drive|usb drive|memory card', '💾'],
        ['network|router|ethernet|wifi|modem', '🌐'],
        ['battery|charger|power bank|powerbank|\bups\b|electrical', '🔋'],
        ['computer|desktop|\bpc\b|mac accessories|drawing tool|stylus|cooling pad', '🖥️'],

        // Beauty & Personal Care
        ['beauty|cosmetic|makeup|skincare|skin care|perfume|fragrance|lipstick|serum|hair care|personal care|shaver|trimmer', '💄'],

        // Vehicles & Motors
        ['motorcycle|motorbike|riding gear|bike accessor|cycling|helmet', '🏍️'],
        ['automotive|\bcar\b|\bcars\b|vehicle|\bmotors\b|\bmotor\b|tyre|tire|diagnostic', '🚗'],

        // Home, Appliances, Kitchen, Cleaning
        ['laundry|washer|dryer|\biron\b|garment steamer|detergent', '🧺'],
        ['kitchen|cookware|bakeware|dinnerware|drinkware|serveware|utensil|grater|peeler|slicer|dishrack|sink|measuring tool', '🍳'],
        ['vacuum|broom|\bbrush\b|\bbrushes\b|sponge|wiper|cleaning|\bmop\b', '🧹'],
        ['appliance', '🏠'],
        ['lighting|\blamp\b|\blamps\b|flashlight|work light|headlamp|\bbulb\b|torch', '💡'],
        ['pillow|bolster|bedding|mattress|blanket|bedsheet', '🛏️'],
        ['\bbath\b|towel|shower', '🛁'],
        ['furniture|decor|sofa|chair|\btable\b|\btables\b|cabinet|shelf', '🛋️'],

        // Tools & DIY
        ['measuring|levelling|level|ruler|scale|tester', '📏'],
        ['paint|sealant|glue|adhesive', '🎨'],
        ['drill|driver|hand tool|power tool|tool set|screw|hammer|wrench|plier|hardware|plumbing|\bdiy\b|fire safety|ladder', '🛠️'],
        ['\blawn\b|garden|plant|seed', '🌿'],

        // Bags, Apparel & Shoes
        ['luggage|suitcase', '🧳'],
        ['\bbag\b|\bbags\b|backpack|handbag|wallet|purse|tote', '🎒'],
        ['travel', '🧳'],
        ['glove', '🧤'],
        ['shoe|sneaker|boot|sandal|slipper|footwear', '👟'],
        ['fashion|clothing|apparel|shirt|dress|jacket|coat|rain coat|trench|jeans|trouser|uniform|jersey', '👕'],

        // Baby, Kids, Toys & Pet Supplies
        ['mother & baby|\bbaby\b|maternity|diaper|pacifier|nursery|stroller', '🍼'],
        ['\bkid\b|\bkids\b|\bchild\b|\bchildren\b', '👶'],
        ['\btoy\b|\btoys\b|doll|puzzle|\bblock\b|\bblocks\b|collectible|remote control|party suppl|\bgame\b|\bgames\b', '🧸'],
        ['\belectronic|\belectronics\b', '💻'],
        ['\bdog\b|\bdogs\b', '🐶'],
        ['\bcat\b|\bcats\b', '🐱'],
        ['\bfish\b|\bfishes\b|aquarium', '🐟'],
        ['\bbird\b|\bbirds\b', '🐦'],
        ['reptile', '🦎'],
        ['\bpet\b|\bpets\b|pet suppl', '🐾'],

        // Sports, Media, Groceries, Digital & Misc
        ['boxing|martial|\bmma\b', '🥊'],
        ['fitness|gym|exercise', '🏋️'],
        ['sport|outdoor|racket|team sports|water sports', '⚽'],
        ['book|ebook|magazine|reading', '📚'],
        ['music|instrument', '🎵'],
        ['movie|film', '🎬'],
        ['grocer|food|bakery|baking|breakfast|candy|chocolate|dairy|fresh|frozen|gourmet|canned|snack', '🛒'],
        ['voucher|gift card|digital|topup|utilit|bnpl|software|hotel', '🎟️'],
        ['charity|donation|donate|zakat', '🤝'],
    ];

    /**
     * Infer a concise emoji icon for a category from its name, optional slug, and parent icon.
     */
    public static function resolve(string $name, ?string $parentIcon = null, string $slug = ''): string
    {
        $haystack = ' ' . strtolower(trim($name . ' ' . str_replace('-', ' ', $slug))) . ' ';

        foreach (self::KEYWORD_RULES as [$pattern, $emoji]) {
            if (preg_match('/(' . $pattern . ')/i', $haystack) === 1) {
                return $emoji;
            }
        }

        $parentIcon = trim((string) $parentIcon);
        if ($parentIcon !== '') {
            return $parentIcon;
        }

        return '🛍️';
    }

    /**
     * Backfill missing (NULL or empty) category icons top-down so child categories
     * inherit their parent's resolved icon when no narrower keyword applies.
     *
     * @return int Number of categories updated
     */
    public static function backfillMissing(bool $overwriteExisting = false): int
    {
        $rows = Category::query()
            ->orderBy('id')
            ->get(['id', 'parent_id', 'name', 'slug', 'icon']);

        if ($rows->isEmpty()) {
            return 0;
        }

        $byParent = [];
        foreach ($rows as $row) {
            $parentId = $row->parent_id ? (int) $row->parent_id : 0;
            $byParent[$parentId][] = $row;
        }

        $resolvedIcons = [];
        $updates = [];

        $queue = [];
        $queued = [];
        foreach ($byParent[0] ?? [] as $root) {
            $queue[] = $root;
            $queued[(int) $root->id] = true;
        }

        $idx = 0;
        while ($idx < count($queue)) {
            $cat = $queue[$idx++];
            $id = (int) $cat->id;
            $parentId = $cat->parent_id ? (int) $cat->parent_id : 0;
            $parentIcon = $parentId ? ($resolvedIcons[$parentId] ?? null) : null;

            $existing = trim((string) ($cat->icon ?? ''));
            $icon = (! $overwriteExisting && $existing !== '')
                ? $existing
                : self::resolve((string) $cat->name, $parentIcon, (string) $cat->slug);

            $resolvedIcons[$id] = $icon;
            if ($overwriteExisting || $existing === '') {
                $updates[$id] = $icon;
            }

            foreach ($byParent[$id] ?? [] as $child) {
                $cid = (int) $child->id;
                if (! isset($queued[$cid])) {
                    $queued[$cid] = true;
                    $queue[] = $child;
                }
            }
        }

        foreach ($rows as $row) {
            $id = (int) $row->id;
            if (isset($resolvedIcons[$id])) {
                continue;
            }
            $existing = trim((string) ($row->icon ?? ''));
            $icon = (! $overwriteExisting && $existing !== '')
                ? $existing
                : self::resolve((string) $row->name, null, (string) $row->slug);
            $resolvedIcons[$id] = $icon;
            if ($overwriteExisting || $existing === '') {
                $updates[$id] = $icon;
            }
        }

        if ($updates !== []) {
            DB::transaction(function () use ($updates): void {
                foreach ($updates as $id => $icon) {
                    Category::where('id', $id)->update(['icon' => $icon]);
                }
            });
            Category::forgetStorefrontCache();
        }

        return count($updates);
    }
}
