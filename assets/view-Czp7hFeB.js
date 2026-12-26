import{c as e,l as t}from"./index-DkMfLfsL.js";var n=`atomic-vec2u-min-max`,r={subgroups:`subgroups`,"texture-formats-tier1":`the wider set of texture formats`,"float32-filterable":`smooth look-ups of 32-bit textures`},i=[`maxBufferSize`,`maxStorageBufferBindingSize`],a=[{limit:`maxComputeWorkgroupStorageSize`,least:25600,words:e=>`${Math.floor(e/1024)} KB shared by one workgroup`}],o=class extends Error{roomy;constructor(e,t=!1){super(e),this.roomy=t}},s=new URLSearchParams(globalThis.location?.search).get(`atomics`)===`32`;async function c(e){if(!navigator.gpu)throw new o(`This browser has no WebGPU.`);let t=await navigator.gpu.requestAdapter();if(!t)throw new o(`The browser did not offer a graphics card. Check that hardware acceleration is on in its settings.`);let c=function(e,t){return e!==`intel`&&e!==`amd`?``:` If this computer also has a faster graphics card, as many laptops do, the browser may be using the built-in one.${t?` In Windows, open Settings > System > Display > Graphics, set the browser to High performance, then quit the browser fully and open it again.`:``}`}(t.info?.vendor??``,navigator.userAgent.includes(`Windows`)),l=Object.entries(r).filter(([e])=>!t.features.has(e));if(l.length>0)throw new o(`This browser or graphics card lacks ${l.map(([e,t])=>`${t} (${e})`).join(`, `)}.${c}`);let u=a.filter(({limit:e,least:n})=>t.limits[e]<n);if(u.length>0)throw new o(`This browser lets the graphics card use ${u.map(({limit:e,words:n})=>n(t.limits[e])).join(` and `)}; mote needs ${u.map(({least:e,words:t})=>t(e)).join(` and `)}.${c}`);let d=t.features.has(`timestamp-query`),f=t.features.has(n)&&!s,p=await t.requestDevice({requiredFeatures:[...Object.keys(r),...d?[`timestamp-query`]:[],...f?[n]:[]],requiredLimits:{...Object.fromEntries(i.map(e=>[e,t.limits[e]])),...Object.fromEntries(a.map(({limit:e,least:t})=>[e,t]))}}).catch(e=>{throw new o(`The graphics card would not start for mote: ${e instanceof Error?e.message:String(e)}`)}),m=[],h=t=>{m.push(t),e(t)};p.addEventListener(`uncapturederror`,e=>h(e.error.message)),p.lost.then(e=>{e.reason!==`destroyed`&&h(`The graphics card stopped drawing (${e.message||`no reason given`}). Reload the page to start again.`)});let{vendor:g,architecture:_}=t.info;return{device:p,card:[g,_].filter(Boolean).join(` `)||`unknown`,timed:d,atomics64:f,errors:m}}var l=.85,u=40,d=13,f=32,p=.25,m=90,h=class{families;seenMs=6;perFamily=.006;beat=1e3/60;gaps=[];halved=!1;against=0;asked=0;timed=0;constructor(e){this.families=e}tick(e){e<=2||e>100||(this.gaps.push(e),this.gaps.length<60||(this.beat=Math.max(4,this.gaps.sort((e,t)=>e-t)[6]),this.gaps.length=0))}hear(e,t,n,r,i){this.asked+=((n?this.families:0)-this.asked)*.06,i!==void 0&&n&&this.timed++,i!==void 0&&i>.05&&this.asked>=f&&this.timed>m&&(this.perFamily=Math.min(.06,Math.max(.001,i/this.asked)));let a=n?Math.max(0,e-this.families*this.perFamily):e,o=l*this.beat,s=this.halved?a<.7*o:this.beat<12&&a>o;this.against=s?this.against+1:Math.max(0,this.against-1),this.against>u&&(this.halved=!this.halved,this.against=0);let c=(this.halved?Math.min(d,o*2):o)-a;r>0&&(c=Math.max(c,this.seenMs));let h=Math.min(t,Math.max(f,c/this.perFamily));this.families+=(h-this.families)*p}},g={f32:{size:4,align:4,whole:!1},u32:{size:4,align:4,whole:!0},"atomic<u32>":{size:4,align:4,whole:!0},vec2f:{size:8,align:8,whole:!1},vec2u:{size:8,align:8,whole:!0},vec3f:{size:12,align:16,whole:!1},vec3u:{size:12,align:16,whole:!0},vec3i:{size:12,align:16,whole:!0},vec4f:{size:16,align:16,whole:!1},vec4u:{size:16,align:16,whole:!0}},_=(e,t)=>Math.ceil(e/t)*t;function v(e,t){let n=RegExp(`struct\\s+${t}\\s*\\{([^}]*)\\}`).exec(e)?.[1];if(n===void 0)throw Error(`no struct ${t} in the shader text`);let r={},i=0,a=4;for(let[,e,o]of n.replace(/\/\/.*$/gm,``).matchAll(/(\w+)\s*:\s*([\w<>]+)/g)){let n=g[o];if(!n)throw Error(`struct ${t}: field ${e} has the unknown type ${o}`);let s=_(i,n.align);r[e]={offset:s,words:n.size/4,whole:n.whole},i=s+n.size,a=Math.max(a,n.align)}return{name:t,size:_(i,a),fields:r}}var y=class{bytes;layout;f32;u32;words;constructor(e,t=1){this.layout=e,this.words=e.size/4,this.bytes=new ArrayBuffer(e.size*t),this.f32=new Float32Array(this.bytes),this.u32=new Uint32Array(this.bytes)}set(e,t,n=0){let r=this.layout.fields[e];if(!r)throw Error(`struct ${this.layout.name} has no field ${e}`);let i=typeof t==`number`?1:t.length;if(i!==r.words)throw Error(`${this.layout.name}.${e} takes ${r.words} numbers, got ${i}`);let a=(n*this.layout.size+r.offset)/4,o=r.whole?this.u32:this.f32;if(typeof t==`number`)o[a]=t;else for(let e=0;e<i;e++)o[a+e]=t[e]}},b=Object.assign({"../shaders/behind.wgsl":`// WHY: leaves out pages that lie behind the hull, whole, before one of their splats is read. A splat finds out for itself that
// it is hidden (splat.wgsl), but to do so its place, its look and its parent's must come from memory, and that is most of
// what the splat pass costs: of the pages in the picture up to half are behind a hill or under a stone in front of them.
//
// The hull is first made smaller: how near it is at the least, over squares of 8, 16, 32 and 64 pixels. A page whose nearest
// place is further than that, over all squares it touches, has no splat in front of the hull.

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var hull : texture_depth_2d;                      // near / depth of the hidden solid
@group(0) @binding(2) var by_8 : texture_storage_2d<r32float, write>;
@group(0) @binding(3) var by_16 : texture_storage_2d<r32float, write>;
@group(0) @binding(4) var by_32 : texture_storage_2d<r32float, write>;
@group(0) @binding(5) var by_64 : texture_storage_2d<r32float, write>;
@group(0) @binding(6) var least_ : texture_2d<f32>;                     // all four
@group(0) @binding(7) var<storage, read> pages : array<Page>;
@group(0) @binding(8) var<storage, read> in_picture : InPicture;
@group(0) @binding(9) var<storage, read> table : array<u32>;            // the chunks of each page, from chunks_from(F)
@group(0) @binding(10) var<storage, read_write> drawing : Drawing;
@group(0) @binding(11) var nearest_ : sampler;

var<workgroup> least : array<f32, 64>;

@compute @workgroup_size(8, 8)
fn shrink(@builtin(global_invocation_id) id: vec3u, @builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) i: u32) {
    let size = vec2f(textureDimensions(hull));
    var low = 1.0;      // no hull is nearer
    // Four texels at a time, from the point between them. Beyond the picture's edge its last ones come again.
    for (var k = 0u; k < 16u; k++) {
        let four = textureGather(hull, nearest_, (vec2f(id.xy * 8u + 2u * vec2u(k & 3u, k >> 2u)) + 1.0) / size);
        low = min(low, min(min(four.x, four.y), min(four.z, four.w)));
    }
    least[i] = low;
    textureStore(by_8, id.xy, vec4f(low));
    workgroupBarrier();
    if (i < 16u) {
        let p = vec2u(i & 3u, i >> 2u);
        let at = p.y * 16u + p.x * 2u;
        textureStore(by_16, group.xy * 4u + p, vec4f(min(min(least[at], least[at + 1u]), min(least[at + 8u], least[at + 9u]))));
    } else if (i < 21u) {
        // A square of 32 pixels, and the last of these threads the one of 64.
        let all_ = i == 20u;
        let p = select(vec2u(i & 1u, (i >> 1u) & 1u), vec2u(0u), all_);
        let across = select(4u, 8u, all_);
        var most = 1.0;
        for (var k = 0u; k < across * across; k++) { most = min(most, least[(p.y * 4u + k / across) * 8u + p.x * 4u + k % across]); }
        if (all_) { textureStore(by_64, group.xy, vec4f(most)); } else { textureStore(by_32, group.xy * 2u + p, vec4f(most)); }
    }
}

// \`reach\`: of the ball round the middles of its splats. Only by its middle does a splat ask whether it is hidden. One too wide for
// that loop does not: wide.wgsl asks at each of its pixels, and part of it may stand clear.
fn hidden(page: Page, reach: f32) -> bool {
    let rel = from_eye(F, page.origin) + page.centre;
    let z = dot(rel, F.ahead);
    let nearest = z - reach;
    if (nearest <= F.near || F.radius * page.spacing * F.focal > F.widest * nearest) { return false; }
    // Where on the picture the cube round that ball lies. One that reaches over the edge is drawn: a splat with its middle out
    // there does not ask.
    let side = vec2f(dot(rel, F.right), -dot(rel, F.up));
    let furthest = z + reach;
    let a = (side - reach) * F.focal;
    let b = (side + reach) * F.focal;
    let lo = axis_of(F) + min(a / nearest, a / furthest);
    let hi = axis_of(F) + max(b / nearest, b / furthest);
    if (any(lo < vec2f(0.0)) || any(hi >= vec2f(F.width, F.height))) { return false; }
    // The smallest squares of which it surely touches no more than four each way.
    let size = max(hi.x - lo.x, hi.y - lo.y);
    if (size > 192.0) { return false; }
    let level = u32(size > 24.0) + u32(size > 48.0) + u32(size > 96.0);
    let from_ = vec2u(lo) >> vec2u(3u + level);
    let to = vec2u(hi) >> vec2u(3u + level);
    // All at once, for one after the other each would be waited for. Past the last one it comes again.
    var least_near = 1.0;
    for (var k = 0u; k < 16u; k++) {
        least_near = min(least_near, textureLoad(least_, min(from_ + vec2u(k & 3u, k >> 2u), to), level).x);
    }
    return least_near * nearest > F.near;
}

@compute @workgroup_size(64)
fn pick(@builtin(global_invocation_id) id: vec3u) {
    if (id.x >= in_picture.count) { return; }
    let entry = in_picture.list[id.x];
    let index = entry.x & 0x3fffffu;
    let count = (entry.x >> 22u) + 1u;
    if ((F.flags & DRAW_EVERY_PAGE) == 0u && hidden(pages[index], bitcast<f32>(entry.y))) { return; }
    let groups = (count + CHUNK - 1u) / CHUNK;
    let first = F.pages + atomicAdd(&drawing.work.batches, groups);
    for (var k = 0u; k < groups; k++) {
        drawing.list[first + k] = pack_batch(index, table[chunks_from(F) + index * 8u + k], min(CHUNK, count - k * CHUNK));
    }
}

// One dimension of a dispatch stops at 65,535 groups, so the batches are laid out in rows of 256.
@compute @workgroup_size(1)
fn finish() {
    drawing.work.x = 256u;
    drawing.work.y = (atomicLoad(&drawing.work.batches) + 255u) / 256u;
    drawing.work.z = 1u;
}
`,"../shaders/choose.wgsl":`//! uses field forest stones skyline seattle
// WHY: decides what ground exists and what is drawn, for every brick at once, with nothing asked of the
// processor. In order: choose, control, retire, accept, orders; then the bricks are made; then commit.
//
// The measure is always the same: how many times too large do a brick's cells look. The worst come first,
// so near ground comes before far ground, and coarse ground beside fine ground, which would crack, comes
// before both. It is measured from where the eye is and from where it is about to be.

// A plan is one word: how badly the brick wants children (its bucket + 1, or 0), and flags.
// The bricks are made by dispatches whose sizes are written here by \`order\` and read straight from here. Nothing that
// makes bricks binds this store: a dispatch may not be read from a store that the same dispatch writes to.
struct Plans { orders : array<u32, 24>, each : array<u32> }
const PLAN_WISH = 127u;
const PLAN_OPEN = 256u;
const PLAN_DROP = 512u;
const PLAN_HIDDEN = 1024u;
const PLAN_LET_GO = 2048u;      // of the field only
const PLAN_FOOT = 4096u;
const PLAN_READY = 8192u;       // it would open now if it had its children
const PLAN_NEWS = 16384u;       // it opens, closes, or the skyline judges it another way

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var<storage, read_write> nodes : array<Node>;
@group(0) @binding(2) var<storage, read_write> plans : Plans;          // indirect dispatches, then a plan for each brick
@group(0) @binding(3) var<storage, read_write> control : Control;      // and the stacks of free places
@group(0) @binding(4) var<storage, read_write> pages : array<Page>;
@group(0) @binding(5) var<storage, read_write> table : array<u32>;     // the chunks of each page, 8 for each, from chunks_from(F)
@group(0) @binding(6) var<storage, read_write> lists : array<List>;    // the jobs of the bricks made, then of those split
@group(0) @binding(7) var<storage, read_write> skyline : array<atomic<i32>>;
// The same store for those who read what nobody is writing: an \`atomicLoad\` goes all the way to the memory for each number.
@group(0) @binding(7) var<storage, read_write> skyline_done : array<i32>;
@group(0) @binding(8) var<storage, read_write> sight : array<atomic<u32>>;     // when each brick was last on screen, by F.clock

const AHEAD      = 1.05;        // ground is made this much before it is needed, beside what motion asks for
const OUT        = 0.55;        // far ground out of sight may be this much coarser; close round the eye it stays whole
const SLIDE_OVER = 0.82;        // the slide is done when the parent's cells are this much too large
const LATE_SLIDE = 0.16;        // seconds a late brick takes to slide in, less when it is badly late
const KEEP_SEEN  = 0.9;         // ground in view is let go below this need, however full the store
const KEEP_MOST  = 2.0;         // and ground out of view below this, at most, before all of it gets coarser: 3.6 times
                                // too coarse. At 6, turning round in a short store found ground behind the eye far too
                                // coarse, and holes at rest. Where the store is short for good, it wants more room
const SEEN_FIRST = 24u;         // buckets ground in view is served before ground out of view: 16 times its need

// Will a walker ask for the ground here (feet.wgsl)? It looks down round the feet, and along the way for the next 0.8 s. Its
// answers come from the field of the bricks whose children are drawn, so those bricks keep it.
fn under_foot(centre: vec3f, half_: f32) -> bool {
    let below = F.feet + F.down * max(0.0, dot(centre - F.feet, F.down));
    let way = 0.8 * (F.course * F.arc * length(F.middle) - F.down * F.rise);
    let along = dot(way, way);
    let next = 0.03 * sqrt(along);      // how far it all moves until these fields are asked for
    if (length(max(abs(below - centre) - half_, vec3f(0.0))) < 0.8 + next) { return true; }
    let near_ = way * clamp(dot(centre, way) / max(along, 1e-6), 0.0, 1.0);
    return length(max(abs(near_ - centre) - half_, vec3f(0.0))) < 0.2 + next;
}

// A place for the field of \`e\`, which is made again there. All it needs is kept: a brick with children has a parent that keeps
// its field. \`most\` lists are free for this.
fn again(e: u32, most: u32) {
    let n = nodes[e];
    let i = atomicAdd(&control.again, 1u);
    if (i >= most) { return; }
    let top = atomicSub(&control.fields, 1);
    if (top <= 0) { atomicAdd(&control.fields, 1); lists[MOST_KIDS + MOST_SPLITS + i].job = Job(FIELDS, NONE, 0u, 0u, n.at, NONE); return; }     // into a place that is made anew after
    let field = control.stacks[FAMILIES + u32(top - 1)];
    let source = select(NONE, nodes[n.parent].field, n.parent != NONE);
    lists[MOST_KIDS + MOST_SPLITS + i].job = Job(field, source, octant_of(n), n.level, n.at, e);
    nodes[e].field = field;
}
fn octant_of(n: Node) -> u32 { return u32(n.at.x & 1) | (u32(n.at.y & 1) << 1u) | (u32(n.at.z & 1) << 2u); }

fn roots_first(e: u32) -> vec3i {
    return vec3i(vec3u(e % 4u, (e / 4u) % 4u, e / 16u)) + ROOT_LOW;
}

@compute @workgroup_size(64)
fn init(@builtin(global_invocation_id) id: vec3u) {
    let i = id.x;
    let root_families = ROOT_COUNT / 8u;
    if (i < FAMILIES - root_families) { control.stacks[i] = FAMILIES - 1u - i; }
    if (i < FIELDS) { control.stacks[FAMILIES + i] = FIELDS - 1u - i; }
    if (i < CHUNKS) { control.stacks[FAMILIES + FIELDS + i] = CHUNKS - 1u - i; }
    if (i < ROOT_COUNT) {
        nodes[i] = Node(roots_first(i), 0u, NONE, NONE, NONE, 0u, -10.0, 1.0, 0u, 0u);
        lists[i].job = Job(FIELDS + i, NONE, 0u, 0u, roots_first(i), i);
    }
    if (i == 0u) {
        atomicStore(&control.families, i32(FAMILIES - root_families));
        atomicStore(&control.fields, i32(FIELDS));
        atomicStore(&control.chunks, i32(CHUNKS));
        atomicStore(&control.kids, ROOT_COUNT);
        atomicStore(&control.splits, 0u);
        atomicStore(&control.dropping, 0u);
        control.keep = 0.2;
        control.strain = 1.0;
    }
}

// The highest slope a patch of ground reaches: at its near edge, its far edge or its middle. A ball around it
// would count far too much level ground as seen.
fn highest(page: Page, rel: vec3f) -> f32 {
    let up = normalize(-F.middle);
    let out = normalize(rel - up * dot(rel, up) + vec3f(1e-5));
    let along = normalize(out - page.axis * dot(out, page.axis) + out * 1e-3) * page.reach;
    let b = bearing(rel);
    return max(b.slope, max(bearing(rel + along).slope, bearing(rel - along).slope)) + 0.8 * page.uneven * page.reach / b.away;
}
// From "how high in this ring" to "how high in all nearer rings". A thread for each ring: one thread for a whole direction
// waited for 512 numbers one after the other.
const LOWEST = i32(-30.0 * FINE);
var<workgroup> rings : array<i32, RINGS>;
@compute @workgroup_size(64)
fn skyline_out(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) r: u32) {
    var airy = false;
    for (var k = max(r, 3u) - 3u; k <= min(r + 3u, RINGS - 1u); k++) {
        airy = airy || skyline_done[(WAYS + group.x) * RINGS + k] > i32(-31.0 * FINE);
    }
    rings[r] = select(skyline_done[group.x * RINGS + r], LOWEST, airy);
    workgroupBarrier();
    var most = LOWEST;
    for (var k = 0u; k < r; k++) { most = max(most, rings[k]); }
    skyline_done[group.x * RINGS + r] = most;
}

// 1 for ground that can be seen, about a half for what soon may be, an eighth for what stays hidden.
fn in_the_open(rel: vec3f, reach: f32, top: f32) -> f32 {
    let b = bearing(rel);
    if (b.away < 2.0 * reach) { return 1.0; }
    let half_ = reach / b.away / 6.2831853 * f32(WAYS);
    if (half_ > 12.0) { return 1.0; }
    var lowest = 1 << 30u;
    let ring = ring_of(b.away - reach);
    for (var w = i32(floor(b.way - half_)); w <= i32(floor(b.way + half_)); w++) {
        lowest = min(lowest, skyline_done[(u32(w) & (WAYS - 1u)) * RINGS + ring]);
    }
    let below = f32(lowest) / FINE - top;
    if (below <= 0.0) { return 1.0; }
    // How long until it comes into view? Either the eye rises as far as it lies below the skyline, or it passes over
    // whatever hides it, which is nearer than it is.
    let speed = length(F.speed);
    let seconds = min(below * b.away * 0.3 / (speed + 3.0), b.away / (speed + 0.1));
    return mix(mix(1.0, 0.5, clamp(seconds * 4.0, 0.0, 1.0)), 0.12, clamp(seconds * 0.5 - 0.1, 0.0, 1.0));
}

// How far a brick has come from its parent's looks to its own. The slide is a matter of distance: it starts where the family
// opens and ends well before one of its members opens in turn. A family that came late slides in over time instead.
fn slide_of(n: Node) -> f32 {
    if (n.parent == NONE || (F.flags & NO_SLIDING) != 0u) { return 1.0; }
    let parent = too_large(n.at >> vec3u(1u), n.level - 1u, vec3f(0.0), control.strain) * slope_allows(pages[n.parent], vec3f(0.0));
    let far = clamp((parent - 1.0) / SLIDE_OVER, 0.0, 1.0);
    let grown = clamp((F.time - n.born) * max(parent, 1.0) / LATE_SLIDE, 0.0, 1.0);
    let slide = min(far * far * (3.0 - 2.0 * far), grown);
    return select(slide, 1.0, slide > 0.995);
}

@compute @workgroup_size(64)
fn choose(@builtin(global_invocation_id) id: vec3u) {
    let e = id.x;
    let n = nodes[e];
    if ((n.state & BUILT) == 0u) { plans.each[e] = 0u; return; }
    // From here on \`n.slide\` is where it stood in the last picture: what opens or closes goes by that.
    let slide = slide_of(n);
    if (slide != n.slide) { nodes[e].slide = slide; }

    // From three places: here, there, and half way, so that passing by close is not missed.
    let half_way = 0.5 * F.soon;
    let large = vec3f(too_large(n.at, n.level, vec3f(0.0), control.strain), too_large(n.at, n.level, F.soon, control.strain),
        too_large(n.at, n.level, half_way, control.strain));
    // Most bricks have no children and look fine enough from everywhere. They want nothing, and their page is not read: all
    // that follows only makes a need smaller.
    if (n.kids == NONE && max(large.x, max(large.y, large.z)) * AHEAD <= 1.0) {
        plans.each[e] = select(0u, PLAN_NEWS, (n.state & HIDDEN) != 0u);
        return;
    }

    let page = pages[e];
    let now = large.x * slope_allows(page, vec3f(0.0));
    let soon = max(large.y * slope_allows(page, F.soon), large.z * slope_allows(page, half_way));
    let h = cell_size(n.level);
    let centre = from_eye(F, corner_of(n.at, n.level)) + 8.0 * h;
    let reach = 13.9 * h;
    var need = max(now, soon) * AHEAD;
    // The same ball round its splats as show.wgsl asks about, or a brick at the edge of the picture would be wanted
    // by one and not by the other.
    var ball = vec4f(centre, reach);
    if (page.count > 0u) { ball = vec4f(from_eye(F, page.origin) + page.centre, max(page.reach, reach)); }
    let seen_now = in_sight(ball.xyz, ball.w, F.ahead);
    let in_view = seen_now || in_sight(ball.xyz - F.soon, ball.w, F.soon_ahead);
    let bubble = clamp(F.deep * 6.0, 10.0, 25.0);
    let away_ball = length(ball.xyz);
    // A full store takes its room from ground out of view first: \`keep\` rises to \`KEEP_MOST\` for that, but never past
    // \`KEEP_SEEN\` for what is in view. Taken from both alike, the whole store filled, and then the ground on screen
    // grew coarser again, a second or two after it had come.
    // Close round the eye counts as in view: let go there, it came back coarse enough to leave holes at a runner's feet.
    let keep = select(control.keep, min(control.keep, KEEP_SEEN), in_view || away_ball < 2.2 * bubble);
    if (!in_view) {
        // Changed for the game: through the long lens of its camera all the land round the picture was wanted as fine as the
        // picture itself, and filled the store. Out of sight it need be no finer than a plain lens would ask.
        need *= mix(1.0, OUT * min(1.0, 1.2 * F.height / F.focal), smoothstep(bubble, 2.2 * bubble, away_ball));
    }
    // What was on screen a moment ago is not hidden, whatever the skyline says: that is an estimate, and caves and
    // arches fool it. Close round the eye stays ready too, so turning your head never waits on nearby stones or their
    // shadows. The clock stands while the eye is still, or bricks would come and go for ever.
    if ((n.state & OPEN) != 0u) {
        var last = 0u;
        for (var o = 0u; o < 8u; o++) { last = max(last, atomicLoad(&sight[n.kids * 8u + o])); }
        atomicStore(&sight[e], last);
    }
    let before = need;
    if (need > 0.12 && away_ball > 2.2 * bubble && F.clock - atomicLoad(&sight[e]) > 40u) {
        if (page.count > 0u) {
            let patch_ = from_eye(F, page.origin) + page.centre;
            need *= in_the_open(patch_, page.reach, highest(page, patch_));
        } else {
            let b = bearing(centre);
            need *= in_the_open(centre, reach, b.slope + 0.62 * reach / b.away);       // half the height of the brick, and a little
        }
    }
    // Changed for the game: beyond the map round Seattle the ground is invented, and seen from far above only: cells of 8 m will do.
    let middle_ = vec3f(corner_of(n.at, n.level) - HOME_AT) * STEP + 8.0 * h;
    let near_home = n.level < 3u || dot(middle_, middle_) < (REACH + reach) * (REACH + reach);
    let can_split = n.level < select(15u, FINEST, near_home) && (n.state >> 8u) != 0u;

    let kid_open = n.kids != NONE && (n.kin & 0xffu) != 0u;
    let grandkids = n.kids != NONE && (n.kin >> 8u) != 0u;
    let was_open = (n.state & OPEN) != 0u;
    var open = was_open;
    if (was_open) {
        // What is in sight is not shut by \`keep\` or the skyline, so pages do not pop back after stopping; but it must
        // always close before its own slide begins, or fine and coarse ground part at silhouette edges and leave cracks.
        open = (now >= 0.97 && n.slide >= 0.999 && (seen_now || need >= keep)) || kid_open;
    } else if (n.kids != NONE && now > 1.0 && need >= keep && n.slide >= 0.999) {
        open = n.parent == NONE || (nodes[n.parent].state & OPEN) != 0u;
    }
    let foot = under_foot(centre, 8.0 * h);
    let hidden = need < before;
    var plan = select(0u, PLAN_OPEN, open) | select(0u, PLAN_HIDDEN, hidden) | select(0u, PLAN_FOOT, foot)
        | select(0u, PLAN_READY, now > 1.0 && n.slide >= 0.999 && !hidden)
        | select(0u, PLAN_NEWS, open != was_open || hidden != ((n.state & HIDDEN) != 0u));
    if (n.kids != NONE) {
        let unwanted = !open && !was_open && need < keep;
        if (unwanted) { atomicAdd(&control.dropping, 1u); }
        // Its family goes, or its field comes back, or its field goes: never two of them. A place taken for the field of a brick that
        // \`retire\` lets go in the same frame went straight to the next one, and two bricks were made into it at once: slabs of
        // other ground stood in a meadow on the way of a fast flight.
        if (unwanted && !grandkids) { plan |= PLAN_DROP; }
        else if (n.field == NONE) { if (foot) { again(e, MOST_SPLITS); } }
        else if (!grandkids && !foot) { plan |= PLAN_LET_GO; }
    }

    // Only children that would be kept: with \`keep\` above 1, ground out of view was made and let go again in every frame.
    if (n.kids == NONE && can_split && need > max(1.0, keep)) {
        // Worst first, but what is in view before what is not: served by need alone, the ground on screen waited
        // until the store was full of ground behind the eye, and rocks came in for seconds.
        let bucket = min(63u, u32(log2(need) * 6.0) + select(0u, SEEN_FIRST, in_view));
        atomicAdd(&control.wish[bucket], 1u);
        plan |= bucket + 1u;
    }
    plans.each[e] = plan;
}

var<workgroup> wished : array<i32, 64>;
@compute @workgroup_size(64)
fn govern(@builtin(local_invocation_index) i: u32) {
    // All at once: one thread waited for them one after the other.
    wished[i] = i32(atomicLoad(&control.wish[i]));
    workgroupBarrier();
    if (i != 0u) { return; }
    var all = 0;
    var seen = 0;
    for (var b = 0u; b < 64u; b++) {
        all += wished[b];
        if (b >= SEEN_FIRST) { seen += wished[b]; }
    }

    // How full is the fullest store, counting what is waiting to be made and what is already on its way out?
    // Lowering \`keep\` or \`strain\` while a long queue was building, or raising \`strain\` while old trees were still
    // peeling off one level a frame, bounced detail back a second after stopping.
    let dropping = i32(atomicLoad(&control.dropping));
    let room = min(f32(atomicLoad(&control.families)) / f32(FAMILIES),
        min(f32(atomicLoad(&control.fields)) / f32(FIELDS), f32(atomicLoad(&control.chunks)) / f32(CHUNKS)));
    let free_after = room + f32(dropping - all) / f32(FAMILIES);
    // Past \`KEEP_SEEN\` only while the store itself is nearly full, not while much is waiting: on a long queue alone, ground
    // out of view grew six times coarser in a store a third full, and at 90 % full, where the store usually stands, turning
    // round found the ground behind the eye three times too coarse. It comes back quickly.
    let short_ = room < 0.03;
    if (free_after < 0.10 || short_) { control.keep = max(control.keep, min(select(KEEP_SEEN, KEEP_MOST, short_), control.keep + 0.05)); }
    if (free_after > 0.18 && room > 0.14) {
        control.keep = select(max(0.15, control.keep - 0.01), max(KEEP_SEEN, control.keep * 0.98), control.keep > KEEP_SEEN);
    }
    // Cells grow larger everywhere only when ground in view waits for room that nothing on its way out will free, and
    // ground out of view has already given what it can. Waiting for the drops to stop as well, a store that was always
    // turning never grew coarser, and settled with a few bricks in view left behind.
    if (short_ && seen > dropping && control.keep >= KEEP_MOST - 0.01) { control.strain = min(4.0, control.strain * 1.008); }
    // Back to finer cells only when the queue is clear and there is room to hold them without bouncing back.
    if (all == 0 && room > 0.08) { control.strain = max(1.0, control.strain * 0.997); }

    // Half speed in the last four per cent while old off-screen trees are still peeling off one level a frame;
    // full speed once they are gone so settling finishes promptly.
    // A split may take two fields: its parent's, made again, and its own where a walker comes.
    let spare = max(0, min(atomicLoad(&control.families), min(atomicLoad(&control.fields) / 2, atomicLoad(&control.chunks) / 64)));
    atomicStore(&control.again, min(atomicLoad(&control.again), MOST_SPLITS));
    let pace = select(i32(F.budget), max(32, i32(F.budget) / 2), room < 0.04 && (control.keep < KEEP_MOST - 0.01 || dropping > 32));
    let budget = max(0, min(pace, spare));
    var bar = 64u;
    var left = budget;
    for (var b = 63; b >= 0; b--) {
        let n = wished[b];
        // An empty bucket changes nothing. It once set the places of the last one served to none, and a lone brick,
        // the last that waited, was never made.
        if (n > 0 && (bar == 64u || left > 0)) {
            bar = u32(b);
            atomicStore(&control.left, min(n, left));
            left = max(0, left - n);
        }
    }
    control.bar = bar;
    control.waiting = u32(max(0, all - budget));
    atomicStore(&control.splits, 0u);
    atomicStore(&control.kids, 0u);
}

// The stacks lie in Control beside their counts, so a count comes in as the place it gave: a pointer into Control
// would alias the stacks.
fn give_back(at: i32, base: u32, value: u32) {
    control.stacks[base + u32(at)] = value;
}

@compute @workgroup_size(64)
fn retire(@builtin(global_invocation_id) id: vec3u) {
    let e = id.x;
    let plan = plans.each[e];
    if ((plan & (PLAN_DROP | PLAN_LET_GO)) == 0u) { return; }
    let family = nodes[e].kids;
    // Not while one of them asks for children of its own, which it may where its parent counts as hidden and it
    // does not. Its place would be given away and filled in the same frame.
    for (var o = 0u; o < 8u; o++) { if ((plans.each[family * 8u + o] & PLAN_WISH) != 0u) { return; } }
    if (nodes[e].field != NONE) {
        give_back(atomicAdd(&control.fields, 1), FAMILIES, nodes[e].field);
        nodes[e].field = NONE;
    }
    if ((plan & PLAN_DROP) == 0u) { return; }
    for (var o = 0u; o < 8u; o++) {
        let kid = family * 8u + o;
        let chunks = (pages[kid].count + CHUNK - 1u) / CHUNK;
        for (var k = 0u; k < chunks; k++) { give_back(atomicAdd(&control.chunks, 1), FAMILIES + FIELDS, table[chunks_from(F) + kid * 8u + k]); }
        pages[kid].count = 0u;
        nodes[kid].state = 0u;
    }
    give_back(atomicAdd(&control.families, 1), 0u, family);
    nodes[e].kids = NONE;
}

@compute @workgroup_size(64)
fn accept(@builtin(global_invocation_id) id: vec3u) {
    let e = id.x;
    let plan = plans.each[e];
    let wish = plan & PLAN_WISH;
    if (wish == 0u || wish - 1u < control.bar) { return; }
    if (wish - 1u == control.bar && atomicSub(&control.left, 1) <= 0) { return; }
    let n = nodes[e];
    let family = control.stacks[u32(atomicSub(&control.families, 1) - 1)];
    let turn = atomicAdd(&control.splits, 1u);
    // Its field serves its children, made in this frame, from a place of its own behind theirs. It is kept only for a walker.
    var field = FIELDS + MOST_KIDS + turn;
    if ((plan & PLAN_FOOT) != 0u) {
        field = control.stacks[FAMILIES + u32(atomicSub(&control.fields, 1) - 1)];
        nodes[e].field = field;
    }
    nodes[e].kids = family;
    nodes[e].kin = 0u;
    // It is made from its parent's, which is made again where it was let go. Up to eight of a family split at once: the
    // first one here sees to it. \`resolve\` then says where it lies.
    if (n.parent != NONE && nodes[n.parent].field == NONE) {
        let bit = 1i << ((e >> 3u) & 15u);
        if ((atomicOr(&skyline[2u * WAYS * RINGS + (e >> 7u)], bit) & bit) == 0) { again(n.parent, 2u * MOST_SPLITS); }
    }
    // Those worth making get lists side by side: gather.wgsl fills them together.
    let worth = (n.state >> 8u) & 255u;
    var i = atomicAdd(&control.kids, countOneBits(worth));
    lists[MOST_KIDS + turn].job = Job(field, NONE, octant_of(n), n.level, n.at, e);
    lists[MOST_KIDS + turn].kids = i | (countOneBits(worth) << 16u);
    for (var o = 0u; o < 8u; o++) {
        let kid = family * 8u + o;
        let at = n.at * 2 + vec3i(vec3u(o & 1u, (o >> 1u) & 1u, o >> 2u));
        pages[kid].count = 0u;
        atomicStore(&sight[kid], atomicLoad(&sight[e]));
        let made = ((worth >> o) & 1u) != 0u;
        nodes[kid] = Node(at, n.level + 1u, e, NONE, NONE, select(BUILT, 0u, made), F.time, select(0.0, 1.0, (F.flags & NO_SLIDING) != 0u), 0u, 0u);
        plans.each[kid] = 0u;       // it was of the brick that had this place before
        if (made) {
            lists[i].job = Job(FIELDS + i, field, o, n.level + 1u, at, kid);
            i++;
        }
    }
}

@compute @workgroup_size(64)
fn resolve(@builtin(global_invocation_id) id: vec3u) {
    if (id.x >= atomicLoad(&control.splits)) { return; }
    let parent = nodes[lists[MOST_KIDS + id.x].job.node].parent;
    if (parent != NONE) { lists[MOST_KIDS + id.x].job.source = nodes[parent].field; }
}

@compute @workgroup_size(1)
fn order() {
    let splits_now = atomicLoad(&control.splits);
    let kids_now = atomicLoad(&control.kids);
    plans.orders[0] = splits_now; plans.orders[1] = 1u; plans.orders[2] = 1u;
    plans.orders[3] = kids_now; plans.orders[4] = 1u; plans.orders[5] = 1u;
    plans.orders[6] = kids_now; plans.orders[7] = 1u; plans.orders[8] = 1u;
    plans.orders[9] = splits_now; plans.orders[10] = 1u; plans.orders[11] = 1u;
    plans.orders[12] = min(atomicLoad(&control.again), 2u * MOST_SPLITS); plans.orders[13] = 1u; plans.orders[14] = 1u;
    plans.orders[15] = 2u * splits_now; plans.orders[16] = 1u; plans.orders[17] = 1u;
    plans.orders[18] = 2u * plans.orders[12]; plans.orders[19] = 1u; plans.orders[20] = 1u;
    atomicStore(&control.again, 0u);
    control.made += splits_now;
    atomicStore(&control.dropping, 0u);
    for (var b = 0u; b < 64u; b++) { atomicStore(&control.wish[b], 0u); }
}

// Puts the plans into effect, a family at a time. Only where there is news: written anew for every brick in every frame, it was
// the second dearest step of choosing, and next to nothing had changed.
@compute @workgroup_size(64)
fn commit(@builtin(global_invocation_id) id: vec3u) {
    let first = id.x * 8u;
    var news = 0u;
    for (var o = 0u; o < 8u; o++) { news |= plans.each[first + o]; }
    if ((news & (PLAN_NEWS | PLAN_WISH | PLAN_DROP)) == 0u) { return; }
    let parent = nodes[first].parent;       // of all eight. The roots lie in eights too, but have none
    var kin = 0u;
    for (var o = 0u; o < 8u; o++) {
        let e = first + o;
        let state = nodes[e].state;
        if ((state & BUILT) == 0u) { continue; }
        let plan = plans.each[e];
        let kids = nodes[e].kids;
        var open = (plan & PLAN_OPEN) != 0u;
        // Given its family in this frame (\`accept\` runs after \`choose\`), it opens now if \`choose\` would open it in the next:
        // waiting a frame, a brick that came into view late was drawn at its old coarseness once more, while its children
        // were ready. They come in looking like it, and slide. Its parent's plan, not its state, which this pass writes.
        // Not below the skyline: kept coarse on purpose, it waits, and its children are judged by the skyline before they show.
        if (!open && (plan & PLAN_WISH) != 0u && (plan & PLAN_READY) != 0u && kids != NONE) {
            open = parent == NONE || (plans.each[parent] & PLAN_OPEN) != 0u;
        }
        let next = (state & ~(OPEN | HIDDEN)) | select(0u, OPEN, open) | select(0u, HIDDEN, (plan & PLAN_HIDDEN) != 0u);
        if (next != state) { nodes[e].state = next; }
        kin |= (select(0u, 1u, open) | select(0u, 256u, kids != NONE)) << o;
    }
    // What the parent must know of them, for \`choose\` and show.wgsl: read from eight records, that was as much as all the rest.
    if (parent != NONE) { nodes[parent].kin = kin; }
}
`,"../shaders/common.wgsl":`// WHY: the records and packings every pass shares. The host reads the layout of Frame and Page
// from this text (src/gpu/layout.ts), so no offset is ever counted by hand.

struct Frame {
    eye_at  : vec3i,    // where the eye is: whole steps of \`unit\` metres from the world's middle
    focal   : f32,      // pixels per unit of tangent
    eye_rest : vec3f,   // and what is left over, metres
    unit    : f32,
    right   : vec3f,
    width   : f32,      // picture size in pixels
    up      : vec3f,
    height  : f32,
    ahead   : vec3f,
    near    : f32,
    sun     : vec3f,    // towards the sun
    radius  : f32,      // footprint of a splat, in spacings
    spacing : f32,      // a page is thinned until its splats are this many pixels apart
    widest  : f32,      // splats with a larger radius, in pixels, are drawn by the triangle hardware
    pages   : u32,
    flags   : u32,
    middle  : vec3f,    // of the world, as seen from the eye. Good to half a metre
    deep    : f32,      // nearness in the finished picture is times this, to fit 16 bits
    feet    : vec3f,    // where the walker's feet look down from, as seen from the eye
    blend   : f32,      // reach of the filter, in pixels
    down    : vec3f,
    detail  : f32,      // ground cells may look this many pixels wide
    soon    : vec3f,    // where the eye will be in a moment, as seen from where it is
    time    : f32,      // seconds
    soon_ahead : vec3f,
    turn    : u32,      // counts frames
    course  : vec3f,    // level direction of travel, for the rays that look along the way
    arc     : f32,      // how fast it goes round the world, radians a second
    speed   : vec3f,    // the eye's, metres a second
    clock   : u32,      // counts frames in which the eye moved
    rise    : f32,      // how fast it climbs, metres a second
    budget  : u32,      // families of bricks made in a frame
    haze    : f32,      // dust in the air, times what is usual
    charts_from : u32,  // level of the smallest chart: chart.wgsl
    high    : f32,      // the eye above the sea, kilometres
    haze_near : f32,    // the stretch the haze is worked out for, kilometres from the eye
    haze_far : f32,
    exposure : f32,     // the eye gets used to the dark
    sky_charts : u32,   // 0: so far away that the skyline does not matter
    bounce  : f32,      // light thrown back by the ground, times what is true
    shift   : vec2f,    // the picture is moved by under a pixel each frame, for the upscaler: pixels
    chunks  : u32,      // the scene's chunks of 64 splats: where the second part of a shared store begins
    // Of the charts, a bit for each: reading a record by its index costs as much as a sample of a picture.
    tops_sure : u32,    // from above: it is there, and the eye within a fifth of its half from its middle
    tops_new  : u32,    // from above: still coming in
    suns_held : u32,    // the sun's: there is one, or one is still going out with none in its place
    suns_new  : u32,    // still coming in, or going out
    suns_two  : u32,    // the one before is still there, going out
    suns_gone : u32,    // and that one alone counts
    suns_apart : u32,   // it lies so far off the next smaller one that some places are near the rim of both (\`are_apart\`, sun.wgsl)
    suns_hollow : u32,  // its middle was left out for a smaller chart
    suns_were_hollow : u32,     // the same of the one before
    suns_due  : u32,    // drawn anew in this frame
    tops_due  : u32,
    sun_quick : f32,    // how much the sun is being dragged, 0 to 1. 0 while it stands or only the day goes by
    tops_right : vec3f, // the axes the charts from above are drawn along: the same for all of them until the eye has flown
    tops_up   : vec3f,  // five kilometres. One drawn before that leans a little against them (\`on_top\`, dome.wgsl)
    tops_towards : vec3f,
}

// Where the view's axis meets the picture, in pixels from its corner: the middle, moved by this frame's shift
// (src/gpu/upscaler.ts). Every pass that goes between a pixel and a direction asks here, or the passes would draw
// one frame at two places.
fn axis_of(f: Frame) -> vec2f { return 0.5 * vec2f(f.width, f.height) + f.shift; }

const DRAW_EVERY_PAGE  = 1u;    // no culling
const DRAW_EVERY_SPLAT = 2u;    // no thinning
const SHOW_PAGES       = 4u;    // colour by page instead of by material
const MAGENTA_SKY      = 8u;    // a sky that cannot be mistaken for ground, to find holes by eye
const NO_CLOSING       = 16u;   // leave gaps open
const NO_FILTER        = 32u;   // each pixel takes its own splat's colour, unblended
const NO_SLIDING       = 64u;   // detail switches at once, as before step 3
const PLAIN_LIGHT      = 256u;  // a sun that nothing hides, and no air: light.wgsl
const NO_SHADOWS       = 512u;

// Splats are stored in chunks of 64. A splat's number is its chunk times 64 plus its place there.
const CHUNK = 64u;
const NUMBER = 0x7fffffffu;     // a splat's number in the picture, without the mark nearest32.wgsl puts on it

// No pass binds more than eight storage buffers, which every card offers, so things that are read together share a
// store, each in a part of its own that starts at a fixed place. Where it lies by splat or chunk comes first, so the
// passes that read only that part read it as before.
// The place store: where each splat lies (\`pack_place\`), from 0, then how its parent looked (\`pack_elder\`).
fn elder_from(f: Frame) -> u32 { return f.chunks * CHUNK; }
// The chunk table: the page of each chunk, from 0. The ground keeps two more parts after it: the chunks of each page,
// eight a page, and its solid blocks, a bit for each, two words a page.
fn chunks_from(f: Frame) -> u32 { return f.chunks; }
fn hull_from(f: Frame) -> u32 { return f.chunks + 8u * f.pages; }

// A page is a patch of up to 512 splats in up to 8 chunks. The first part of any length covers it evenly.
struct Page {
    origin  : vec3i,    // corner of the cube that holds the page, in steps of Frame.unit
    size    : f32,      // edge of that cube, metres
    centre  : vec3f,    // sphere around the page, metres from that corner
    reach   : f32,
    axis    : vec3f,    // mean normal
    spread  : f32,      // sine of the widest angle between the axis and a normal in the page
    spacing : f32,      // metres between neighbours when every splat is drawn
    count   : u32,
    owner   : u32,      // the thing it belongs to
    uneven  : f32,      // how far its normals scatter: 0 for a plane
}

// From the eye to a place. The large numbers are taken from each other while they are whole, so nothing is lost.
// Beyond the reach of that (the far side of a world) half a metre does not matter.
fn from_eye(f: Frame, at: vec3i) -> vec3f {
    let far = vec3f(at) - vec3f(f.eye_at);
    return select(vec3f(at - f.eye_at), far, abs(far) > vec3f(1.0e9)) * f.unit - f.eye_rest;
}

fn in_view(f: Frame, rel: vec3f, reach: f32) -> bool {
    let z = dot(rel, f.ahead);
    if (z < f.near - reach) { return false; }
    let tx = 0.5 * f.width / f.focal;
    let ty = 0.5 * f.height / f.focal;
    let x = abs(dot(rel, f.right)) - z * tx;
    let y = abs(dot(rel, f.up)) - z * ty;
    return x <= reach * sqrt(1.0 + tx * tx) && y <= reach * sqrt(1.0 + ty * ty);
}

// What the cut decides and the later passes read.
struct Work {
    x       : u32,              // indirect dispatch of the splat pass
    y       : u32,
    z       : u32,
    batches : atomic<u32>,      // chunks, or parts of one, to draw
    splats  : atomic<u32>,
    pages   : atomic<u32>,
    hull_corners : u32,         // indirect draw of the hull
    hull_blocks  : atomic<u32>,
    hull_first   : u32,
    hull_base    : u32,
    late    : atomic<u32>,      // pages on screen whose cells are too large by more than a tenth
    worst   : atomic<u32>,      // how many times too large the worst one is, in hundredths
}
// The same, for the passes after the cut, which only read it.
struct WorkRead {
    x : u32, y : u32, z : u32, batches : u32, splats : u32, pages : u32,
    hull_corners : u32, hull_blocks : u32, hull_first : u32, hull_base : u32, late : u32, worst : u32,
}
// What the cut decides, in one store: \`Work\`, then in \`list\` the footprint and slide of each page, from 0, and the
// batches to draw, from F.pages. The splat pass and the hull are dispatched and drawn from \`Work\` itself.
struct Drawing { work : Work, list : array<vec2u> }
struct DrawingRead { work : WorkRead, list : array<vec2u> }

// The pages in the picture, before those behind the hull are left out (behind.wgsl): each a page in 22 bits, above it the
// number of its splats to draw, less one; and how far from the page's middle the middles of its splats lie at most, metres.
// The pass that goes through them is dispatched from the head.
struct InPicture { x : u32, y : u32, z : u32, count : u32, list : array<vec2u> }
fn pack_in_picture(page: u32, count: u32, reach: f32) -> vec2u { return vec2u(page | ((count - 1u) << 22u), bitcast<u32>(reach)); }

// A batch is a page, and a chunk with the number of its splats to draw (less one) above it.
fn pack_batch(page: u32, chunk: u32, live: u32) -> vec2u { return vec2u(page, chunk | ((live - 1u) << 24u)); }

// Place: 8 bits an axis inside the page's cube. Above it, how far along its parent's normal the splat must go
// to lie on its parent's surface: 8 bits for +-SLIDE cells. Its own normal would not do: the side of a stone
// that is new here looks level, and would never meet the ground.
const SLIDE = 2.5;
fn pack_place(p: vec3f, slide: f32) -> u32 {
    let q = vec3u(clamp(p, vec3f(0.0), vec3f(0.99999)) * 256.0);
    let s = bitcast<u32>(i32(round(clamp(slide / SLIDE, -1.0, 1.0) * 127.0))) & 255u;
    return q.x | (q.y << 8u) | (q.z << 16u) | (s << 24u);
}
fn unpack_slide(w: u32) -> f32 { return f32(bitcast<i32>(w) >> 24u) / 127.0 * SLIDE; }
fn unpack_place(w: u32) -> vec3f {
    return (vec3f(f32(w & 255u), f32((w >> 8u) & 255u), f32((w >> 16u) & 255u)) + 0.5) / 256.0;
}

// Normal: octahedral, 12 bits an axis. Above it the roughness, 4 bits, and the parent's, 4 bits.
fn pack_normal(n: vec3f, rough: f32) -> u32 { return pack_normals(n, rough, rough); }
fn pack_normals(n: vec3f, rough: f32, elder: f32) -> u32 {
    let m = n.xy / (abs(n.x) + abs(n.y) + abs(n.z));
    let flip = (1.0 - abs(m.yx)) * select(vec2f(-1.0), vec2f(1.0), m >= vec2f(0.0));
    let o = select(m, flip, n.z < 0.0) * 0.5 + 0.5;
    let q = vec2u(round(clamp(o, vec2f(0.0), vec2f(1.0)) * 4095.0));
    return q.x | (q.y << 12u) | (u32(round(clamp(rough, 0.0, 1.0) * 15.0)) << 24u) | (u32(round(clamp(elder, 0.0, 1.0) * 15.0)) << 28u);
}
fn unpack_normal(w: u32) -> vec3f {
    let o = vec2f(f32(w & 4095u), f32((w >> 12u) & 4095u)) / 4095.0 * 2.0 - 1.0;
    let z = 1.0 - abs(o.x) - abs(o.y);
    let t = max(-z, 0.0);
    return normalize(vec3f(o + select(vec2f(t), vec2f(-t), o >= vec2f(0.0)), z));
}
fn unpack_rough(w: u32, slide: f32) -> f32 { return mix(f32(w >> 28u), f32((w >> 24u) & 15u), slide) / 15.0; }

// Colour: linear light stored as its square root, which spends the 8 bits where the eye needs them.
fn pack_colour(c: vec3f) -> u32 { return pack4x8unorm(vec4f(sqrt(clamp(c, vec3f(0.0), vec3f(1.0))), 0.0)); }
fn unpack_colour(w: u32) -> vec3f { let c = unpack4x8unorm(w).rgb; return c * c; }

// Above the colour: how much the splat bends, as 1 / radius in its own cells, 4 bits, and as its parent had it, 4 bits.
fn pack_bend(own: f32, elder: f32) -> u32 {
    let q = vec2u(round(sqrt(clamp(vec2f(own, elder), vec2f(0.0), vec2f(1.0))) * 15.0));
    return (q.x << 24u) | (q.y << 28u);
}
fn unpack_bend(w: u32, slide: f32) -> f32 {
    let b = vec2f(f32((w >> 24u) & 15u), f32(w >> 28u)) / 15.0;
    return mix(b.y * b.y, b.x * b.x, slide);
}

// Where a ray (length 1 along the view) meets a splat, as a depth; 0 if it misses. A splat is a disc on the
// ground, and a piece of a ball on a stone. Flat discs stuck out over the edge of a small stone like scales,
// and its outline jumped whenever finer splats took over. \`bend\` in 1 / metres.
fn meet_splat(rel: vec3f, normal: vec3f, bend: f32, reach: f32, ray: vec3f) -> f32 {
    var t = 0.0;
    if (bend <= 0.0) {
        let slope = dot(normal, ray);
        if (slope > -1e-5) { return 0.0; }
        t = dot(normal, rel) / slope;
    } else {
        let radius = 1.0 / bend;
        let middle = rel - normal * radius;
        let along = dot(ray, middle) / dot(ray, ray);
        let past = middle - ray * along;
        let inside = radius * radius - dot(past, past);
        if (inside < 0.0) { return 0.0; }
        t = along - sqrt(inside / dot(ray, ray));
    }
    let off = ray * t - rel;
    return select(0.0, t, dot(off, off) <= reach * reach);
}

// The parent's look, in one word, as the difference from the splat's own: 7 bits an axis for how the normal
// leans, 6 bits a channel for the colour. Small differences are kept finely and large ones coarsely (the
// steps grow with the square). The whole look in 32 bits was too coarse: smooth sand flickered while it slid.
// Even steps with a low limit cut off the large ones: moss jumped to rock.
const LEAN = 1.2;
const TINT = 0.6;
fn beside(n: vec3f) -> mat2x3f {
    let a = normalize(cross(n, select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), abs(n.x) > 0.7)));
    return mat2x3f(a, cross(n, a));
}
fn in_steps(x: f32, range: f32, most: f32) -> u32 {
    let y = sign(x) * sqrt(min(abs(x) / range, 1.0));
    return u32(round((y * 0.5 + 0.5) * most));
}
fn from_step(w: u32, range: f32, most: f32) -> f32 {
    let y = f32(w) / most * 2.0 - 1.0;
    return y * abs(y) * range;
}
fn pack_elder(own_n: vec3f, own_c: vec3f, n: vec3f, c: vec3f) -> u32 {
    let b = beside(own_n);
    let m = n / max(dot(n, own_n), 0.5);
    let d = sqrt(clamp(c, vec3f(0.0), vec3f(1.0))) - sqrt(own_c);
    return in_steps(dot(m, b[0]), LEAN, 126.0) | (in_steps(dot(m, b[1]), LEAN, 126.0) << 7u)
         | (in_steps(d.x, TINT, 62.0) << 14u) | (in_steps(d.y, TINT, 62.0) << 20u) | (in_steps(d.z, TINT, 62.0) << 26u);
}
fn elder_normal(w: u32, own: vec3f) -> vec3f {
    return normalize(own + beside(own) * vec2f(from_step(w & 127u, LEAN, 126.0), from_step((w >> 7u) & 127u, LEAN, 126.0)));
}
fn elder_colour(w: u32, own: vec3f) -> vec3f {
    let c = max(sqrt(own) + vec3f(from_step((w >> 14u) & 63u, TINT, 62.0), from_step((w >> 20u) & 63u, TINT, 62.0), from_step(w >> 26u, TINT, 62.0)), vec3f(0.0));
    return c * c;
}

fn hash(x: u32) -> u32 {
    let v = x * 747796405u + 2891336453u;
    let w = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
    return (w >> 22u) ^ w;
}
fn hash2(a: u32, b: u32) -> u32 { return hash(a ^ (hash(b) + 0x9e3779b9u)); }
fn unit(h: u32) -> f32 { return f32(h >> 8u) / 16777216.0; }
`,"../shaders/cut.wgsl":`// WHY: decides what to draw. Every page decides for itself, all at once: is it in view, does it face
// the eye, and how many of its splats can the pixels use. The rest of the frame costs only that much.

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var<storage, read> pages : array<Page>;
@group(0) @binding(2) var<storage, read_write> drawing : Drawing;      // footprint in metres and slide of each page
@group(0) @binding(3) var<storage, read_write> in_picture : InPicture;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
    let index = id.x;
    if (index >= F.pages) { return; }
    let page = pages[index];
    let rel = from_eye(F, page.origin) + page.centre;
    let away = length(rel);

    if ((F.flags & DRAW_EVERY_PAGE) == 0u) {
        if (!in_view(F, rel, page.reach)) { return; }
        // Every normal in the page points away from every place the page could be seen from.
        if (dot(rel, page.axis) > page.spread * away + page.reach) { return; }
    }

    var share = 1.0;
    if ((F.flags & DRAW_EVERY_SPLAT) == 0u) {
        let pixels = page.spacing * F.focal / max(away - page.reach, F.near);
        share = clamp((pixels / F.spacing) * (pixels / F.spacing), 0.0, 1.0);
    }
    let count = clamp(u32(ceil(share * f32(page.count))), 1u, page.count);
    let footprint = F.radius * page.spacing * sqrt(f32(page.count) / f32(count));
    drawing.list[index] = vec2u(bitcast<u32>(footprint), bitcast<u32>(1.0));

    in_picture.list[atomicAdd(&drawing.work.pages, 1u)] = pack_in_picture(index, count, page.reach);
    atomicAdd(&drawing.work.splats, count);
}

@compute @workgroup_size(1)
fn finish() {
    in_picture.count = atomicLoad(&drawing.work.pages);
    in_picture.x = (in_picture.count + 63u) / 64u;
    in_picture.y = 1u;
    in_picture.z = 1u;
    drawing.work.hull_corners = 18u;
}
`,"../shaders/emit.wgsl":`//! uses field forest stones seattle
// WHY: turns a brick's field into splats. Every cell the surface passes through gives one splat, pulled
// onto the surface. Normal and colour are worked out here, once, and so is the look of the parent at the same
// spot: a new splat starts out as a piece of its parent and slides from there to itself.
//
// In three steps. \`cells\` finds the cells of a brick and takes room for their splats. \`splats\` makes them, 64 at a time: each
// chunk has 64 threads of its own. \`page\` sums the brick up. In one step it took a sixth longer: the 256 threads of a brick made
// its splats in two rounds, few bricks have enough for the second, and all of them held the room that one splat needs while
// they looked for cells.

// The chunks to fill: which job, which of its chunks (from bit 12), how many splats (from bit 16); and where it lies.
struct Queue { x : atomic<u32>, y : u32, z : u32, count : atomic<u32>, list : array<vec2u> }
struct QueueRead { x : u32, y : u32, z : u32, count : u32, list : array<vec2u> }
const AT_ONCE = 4u;             // chunks a group of \`splats\` fills

@group(0) @binding(0) var<storage, read> lists : array<List>;          // each brick's job, and the stones that touch it
@group(0) @binding(1) var<storage, read> field : array<u32>;      // halves, two to a word
@group(0) @binding(2) var<storage, read_write> pages : array<Page>;
@group(0) @binding(3) var<storage, read_write> place : array<u32>;     // and the parent's look, from elder_from(F). \`cells\` leaves each splat's cell in it
@group(0) @binding(4) var<storage, read_write> look : array<vec2u>;
@group(0) @binding(5) var<storage, read_write> table : array<u32>;     // the page of each chunk, the chunks of each page, its solid blocks
@group(0) @binding(6) var<storage, read_write> nodes : array<Node>;
@group(0) @binding(7) var<storage, read_write> control : Control;
@group(0) @binding(8) var<uniform> F : Frame;
@group(0) @binding(9) var<storage, read_write> made : array<Made>;
@group(0) @binding(10) var<storage, read_write> queue : Queue;
@group(0) @binding(10) var<storage, read> turns : QueueRead;           // the same, for \`splats\`, which is dispatched from it

const POINTS = 17u;
const MOST   = 512u;
const BAND   = 1.35;            // cells: all finer octaves together move the surface at most 0.75 in
const STANDS = 1.75;            // and out, with the stones still to come, which are half as large there
const SINK   = 1.3;             // cells: the hull stays this far below, so it never shows
const CLOSE  = 0.1;             // cells: a pull shorter than this ends on the surface. A place is kept in steps of 1/16
const CLOSE_THERE = 0.25;       // and on the parent's, whose cells are twice as large
const FROM_AFAR = 8u;           // below this level cells are kilometres, and the snow line lies within a part of one
const CLOSE_AFAR = 0.01;

fn weight(base: u32, c: vec3u) -> f32 { let o = base + c.x + SIDE * (c.y + SIDE * c.z); return half_at(field[o >> 1u], o); }

// Slope and value of the field at p, in cells.
fn sample(base: u32, p: vec3f) -> vec4f {
    let c = min(vec3u(p), vec3u(15u));
    let t = p - vec3f(c);
    let x = spline(t.x); let y = spline(t.y); let z = spline(t.z);
    let dx = spline_slope(t.x); let dy = spline_slope(t.y); let dz = spline_slope(t.z);
    var r = vec4f(0.0);
    for (var k = 0u; k < 4u; k++) {
        for (var j = 0u; j < 4u; j++) {
            let o = base + c.x + SIDE * (c.y + j + SIDE * (c.z + k));
            let word = o >> 1u;
            let row = four_at(field[word], field[word + 1u], field[word + 2u], o);
            let s = dot(row, x);
            r += vec4f(dot(row, dx) * y[j] * z[k], s * dy[j] * z[k], s * y[j] * dz[k], s * y[j] * z[k]);
        }
    }
    return r;
}

// The surface as it is drawn at a level: the ground, or a stone that stands out of it. \`on\` is that stone. Most stones of a brick lie
// nowhere near, so only those of \`some\` are asked, the bits of the block that p lies in, and those past the 32nd, of which there
// are seldom any. The others would be passed over here.
struct Surface { field : vec4f, on : i32 }
const STONE_REACH = 3.0;
fn with_stones(list: u32, some: u32, near: u32, ground: vec4f, p: vec3f, level: u32) -> Surface {
    var r = Surface(ground, -1);
    var bits = some;
    var next = 32u;
    while (bits != 0u || next < near) {
        var k = next;
        if (bits != 0u) { k = firstTrailingBit(bits); bits &= bits - 1u; } else { next++; }
        let size = lists[list].stones[k].size;
        if (size > level || size + SWALLOWED <= level) { continue; }
        let off = p - lists[list].stones[k].at;
        let bound = lists[list].stones[k].bound;
        let most = min(bound + STONE_REACH, stone_within(bound, r.field.w));
        if (most <= 0.0 || dot(off, off) > most * most) { continue; }
        let d = stone_at(lists[list].stones[k], p);
        if (d.w < r.field.w) { r = Surface(d, i32(k)); }
    }
    return r;
}
// The bits of the stones that reach a block, or \`margin\` beyond it: of the near ones, or of the far.
fn stones_near(list: u32, far: bool, block: vec3u, margin: f32) -> u32 {
    let low = vec3f(block * 4u) - margin;
    let high = vec3f(block * 4u + 4u) + margin;
    let count = select(0u, 0u, far);
    var bits = 0u;
    for (var k = 0u; k < min(count, 32u); k++) {
        let i = select(k, ROOM_ - 1u - k, far);
        let at = lists[list].stones[i].at;
        let bound = lists[list].stones[i].bound;
        let most = max(bound + STONE_REACH, 1.23 * bound) + 0.01;       // \`with_stones\` and \`skin\` look no further
        let gap = at - clamp(at, low, high);
        if (dot(gap, gap) <= most * most) { bits |= 1u << k; }
    }
    return bits;
}
fn block_of(c: vec3u) -> u32 { let b = min(c >> vec3u(2u), vec3u(3u)); return b.x + 4u * (b.y + 4u * b.z); }

// The parent's surface, in cells of the child. Beyond the parent's edge it goes straight on.
fn elder_at(list: u32, some: u32, near: u32, job: Job, p: vec3f) -> Surface {
    let q = vec3f(vec3u(job.octant & 1u, (job.octant >> 1u) & 1u, job.octant >> 2u)) * 16.0 + p;
    let c = clamp(q, vec3f(0.0), vec3f(31.998));
    let v = sample(job.source * STRIDE, c * 0.5);
    return with_stones(list, some, near, vec4f(v.xyz, 2.0 * v.w + dot(v.xyz, q - c)), p, job.level - 1u);
}

// A cell's turn. The coarsest choice of eighth changes fastest, so the first cells in line are spread over
// the whole brick; which eighth comes first is scrambled by the path so far.
fn rank_of(c: vec3u, seed: u32) -> u32 {
    var path = seed;
    var rank = 0u;
    for (var l = 0u; l < 4u; l++) {
        let s = 3u - l;
        let o = ((c.x >> s) & 1u) | (((c.y >> s) & 1u) << 1u) | (((c.z >> s) & 1u) << 2u);
        rank |= (o ^ (hash(path) >> 29u)) << (3u * l);
        path = hash2(path, o + 1u);
    }
    return rank;
}

// The three rows of weights round a corner in one layer, each summed along x.
fn rows_at(base: u32, foot: vec2u, z: u32) -> vec3f {
    var r : vec3f;
    for (var y = 0u; y < 3u; y++) {
        let o = base + foot.x + SIDE * (foot.y + y + SIDE * z);
        let h = three_at(field[o >> 1u], field[(o >> 1u) + 1u], o);
        r[y] = h.x + 4.0 * h.y + h.z;
    }
    return r;
}
// The least and the most of the four corners of a cell in one layer.
fn level_at(foot: vec2u, z: u32) -> vec2f {
    let o = foot.x + POINTS * (foot.y + POINTS * z);
    let v = vec4f(point[o], point[o + 1u], point[o + POINTS], point[o + POINTS + 1u]);
    return vec2f(min(min(v.x, v.y), min(v.z, v.w)), max(max(v.x, v.y), max(v.z, v.w)));
}

// Lowers a column of corners to the stones that stand there. Each stone is asked once which corners of the column it reaches, and all
// columns ask the same one at a time. With the question put at each corner, stones took half of this step. Those deep in the
// ground are passed over: nothing below asks how deep they lie.
fn stones_over(list: u32, level: u32, near: u32, i: u32, from_: u32, to: u32) {
    let foot = vec2f(vec2u(i % POINTS, i / POINTS));
    var close = 0u;
    for (var k = 0u; k < near; k++) {
        let size = lists[list].stones[k].size;
        if (size > level || size + SWALLOWED <= level) { continue; }
        let at = lists[list].stones[k].at;
        let bound = lists[list].stones[k].bound;
        let aside = foot - at.xy;
        let most = bound + STONE_REACH;
        let up = most * most - dot(aside, aside);
        if (up <= 0.0) { continue; }
        let reach = sqrt(up);
        var z = u32(clamp(ceil(at.z - reach), f32(from_), f32(to)));
        let last = u32(clamp(floor(at.z + reach) + 1.0, f32(from_), f32(to)));
        if (z >= last) { continue; }
        let s = lists[list].stones[k];
        for (; z < last; z++) {
            let o = i + POINTS * POINTS * z;
            let value = point[o];
            let within = stone_within(bound, value);
            let off = vec3f(aside, f32(z) - at.z);
            if (value <= -BAND || within <= 0.0 || dot(off, off) > within * within) { continue; }
            let d = stone_at(s, vec3f(foot, f32(z))).w;
            if (abs(d) < STANDS) { close |= 1u << z; }
            point[o] = min(value, d);
        }
    }
    if (close != 0u) { atomicOr(&by_stones[i], close); }
}

var<workgroup> point : array<f32, 4913>;
var<workgroup> by_stones : array<atomic<u32>, 289>; // the corners close to the skin of a stone, a bit each
var<workgroup> mask : array<atomic<u32>, 128>;      // the cells that give a splat, by rank
var<workgroup> eights : array<u32, 16>;             // how many of them in each eight words of it, and before those
var<workgroup> before : array<u32, 16>;
var<workgroup> total : u32;
var<workgroup> chunks : array<u32, 8>;
var<workgroup> octants : atomic<u32>;
var<workgroup> hollow : array<atomic<u32>, 2>;      // a bit for each block of 4 x 4 x 4 cells that is not solid
// For each such block a bit for each of the first 32 stones that the block can meet.
var<workgroup> meeting : array<u32, 64>;

@compute @workgroup_size(256)
fn cells(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) l: u32) {
    let list = group.x;
    let job = lists[list].job;
    let base = job.target_ * STRIDE;
    let seed = corner_hash(job.at, job.level);
    let near = 0u;
    if (l < 192u) {
        let i = l & 63u;
        let bits = stones_near(list, l >= 128u, vec3u(i & 3u, (i >> 2u) & 3u, i >> 4u), select(0.25 + SLIDE, 0.0, l < 64u));
        if (l < 64u) { meeting[i] = bits; } else { made[list].touching[i][(l >> 6u) - 1u] = bits; }
    }
    workgroupBarrier();

    // The field at the 17 x 17 x 17 corners of the cells. Each thread takes a column of them: going up, a corner shares two of
    // its three layers of weights with the one before. The last 33 columns are shared out, three corners a thread: with a
    // second round of whole columns 223 threads waited as long again.
    for (var turn = 0u; turn < 2u; turn++) {
        var i = l;
        var from_ = 0u;
        var to = POINTS;
        if (turn == 1u) {
            i = 256u + l % 33u;
            from_ = 3u * (l / 33u);
            to = min(from_ + 3u, POINTS);
        }
        if (from_ >= to) { break; }
        let foot = vec2u(i % POINTS, i / POINTS);
        var a = rows_at(base, foot, from_);
        var b = rows_at(base, foot, from_ + 1u);
        for (var z = from_; z < to; z++) {
            let d = rows_at(base, foot, z + 2u);
            let s = a.x + 4.0 * a.y + a.z + 4.0 * b.x + 16.0 * b.y + 4.0 * b.z + d.x + 4.0 * d.y + d.z;
            point[i + POINTS * POINTS * z] = s / 216.0;
            a = b;
            b = d;
        }
        stones_over(list, job.level, near, i, from_, to);
    }
    workgroupBarrier();

    // Which cells the surface crosses, a column a thread. What only some cells need is asked after the whole column, one after
    // the other: asked on the way, all 32 columns that run together waited in every cell where one of them had to.
    let foot = vec2u(l & 15u, l >> 4u);
    var crossings = 0u;
    var close = 0u;
    var worth = 0u;
    var air = 0u;
    var under = level_at(foot, 0u);
    for (var z = 0u; z < 16u; z++) {
        let over = level_at(foot, z + 1u);
        let lo = min(under.x, over.x);
        let hi = max(under.y, over.y);
        if (hi >= -SINK) { air |= 1u << (z >> 2u); }
        if (lo < STANDS && hi > -BAND) { worth |= 1u << (z >> 3u); }
        if (lo < 0.0 && hi >= 0.0) { crossings |= 1u << z; }
        else if (lo < 1.0 && hi > -1.0) { close |= 1u << z; }
        under = over;
    }
    // A small stone can look out between the corners. Without those cells it was an arc or a few specks.
    for (close &= atomicLoad(&by_stones[foot.x + POINTS * foot.y]); close != 0u; close &= close - 1u) {
        let c = vec3u(foot, firstTrailingBit(close));
        let some = meeting[block_of(c)];
        let a = level_at(foot, c.z);
        let b = level_at(foot, c.z + 1u);
        let d = with_stones(list, some, near, vec4f(0.0, 0.0, 0.0, 0.5 * (min(a.x, b.x) + max(a.y, b.y))), vec3f(c) + 0.5, job.level);
        if (d.on >= 0 && abs(d.field.w) < 0.45 * dot(abs(d.field.xyz), vec3f(1.0))) { crossings |= close & (~close + 1u); }
    }
    for (var bits = crossings; bits != 0u; bits &= bits - 1u) {
        let rank = rank_of(vec3u(foot, firstTrailingBit(bits)), seed);
        atomicOr(&mask[rank >> 5u], 1u << (rank & 31u));
    }
    let eighth = (foot.x >> 3u) | ((foot.y >> 3u) << 1u);
    if (worth != 0u) { atomicOr(&octants, ((worth & 1u) << eighth) | ((worth >> 1u) << (eighth + 4u))); }
    let block = (foot.x >> 2u) + 4u * (foot.y >> 2u);
    if ((air & 3u) != 0u) { atomicOr(&hollow[0], ((air & 1u) | ((air & 2u) << 15u)) << block); }
    if ((air & 12u) != 0u) { atomicOr(&hollow[1], (((air >> 2u) & 1u) | ((air & 8u) << 13u)) << block); }
    workgroupBarrier();

    if (l < 16u) {
        var sum = 0u;
        for (var k = 0u; k < 8u; k++) { sum += countOneBits(atomicLoad(&mask[8u * l + k])); }
        eights[l] = sum;
    }
    workgroupBarrier();
    if (l < 16u) {
        var sum = 0u;
        for (var k = 0u; k < l; k++) { sum += eights[k]; }
        before[l] = sum;
        if (l == 15u) {
            // Room for the splats. If the store is empty after all, the brick goes without some.
            sum += eights[15];
            let want = i32((min(sum, MOST) + CHUNK - 1u) / CHUNK);
            let top = atomicSub(&control.chunks, want);
            let got = clamp(top, 0, want);
            if (got < want) { atomicAdd(&control.chunks, want - got); }
            let count = min(sum, u32(got) * CHUNK);
            let turn = atomicAdd(&queue.count, u32(got));
            atomicMax(&queue.x, (turn + u32(got) + AT_ONCE - 1u) / AT_ONCE);
            for (var k = 0u; k < u32(got); k++) {
                let chunk = control.stacks[FAMILIES + FIELDS + u32(top) - 1u - k];
                chunks[k] = chunk;
                made[list].chunks[k] = chunk;
                table[chunks_from(F) + job.node * 8u + k] = chunk;
                table[chunk] = job.node;
                queue.list[turn + k] = vec2u(list | (k << 12u) | (min(count - k * CHUNK, CHUNK) << 16u), chunk);
            }
            total = count;
            made[list].count = count;
            table[hull_from(F) + 2u * job.node] = ~atomicLoad(&hollow[0]);     // a bit for each solid block of 4 cells
            table[hull_from(F) + 2u * job.node + 1u] = ~atomicLoad(&hollow[1]);
            nodes[job.node].state = BUILT | (atomicLoad(&octants) << 8u);
        }
    }
    workgroupBarrier();

    // Each cell's place is how many come before it, by rank.
    for (; crossings != 0u; crossings &= crossings - 1u) {
        let cell = vec3u(foot, firstTrailingBit(crossings));
        let rank = rank_of(cell, seed);
        let word = rank >> 5u;
        var i = before[word >> 3u] + countOneBits(atomicLoad(&mask[word]) & ((1u << (rank & 31u)) - 1u));
        for (var k = word & 0x78u; k < word; k++) { i += countOneBits(atomicLoad(&mask[k])); }
        if (i < total) { place[chunks[i / CHUNK] * CHUNK + i % CHUNK] = start_in_cell(cell, seed); }
    }
}

// Where a splat starts: somewhere in its cell, and from there pulled to the surface as the cell's corners have it. Mostly that is
// so close that one look at the field itself does the rest. The cell, 4 bits an axis, and the place in it, 6 bits an axis.
fn start_in_cell(cell: vec3u, seed: u32) -> u32 {
    let id = cell.x | (cell.y << 4u) | (cell.z << 8u);
    let dice = hash2(seed, id);
    var t = 0.1 + 0.8 * vec3f(unit(dice), unit(hash(dice)), unit(hash(dice + 1u)));
    let o = cell.x + POINTS * (cell.y + POINTS * cell.z);
    let a = vec4f(point[o], point[o + POINTS], point[o + POINTS * POINTS], point[o + POINTS * POINTS + POINTS]);
    let b = vec4f(point[o + 1u], point[o + POINTS + 1u], point[o + POINTS * POINTS + 1u], point[o + POINTS * POINTS + POINTS + 1u]);
    let along = b - a;
    let v = a + along * t.x;
    let low = mix(v.xz, v.yw, t.y);
    let rise = mix(along.xz, along.yw, t.y);
    let slope = vec3f(mix(rise.x, rise.y, t.z), mix(v.y - v.x, v.w - v.z, t.z), low.y - low.x);
    t -= slope * (mix(low.x, low.y, t.z) / max(dot(slope, slope), 0.05));
    let q = vec3u(clamp(t, vec3f(0.0), vec3f(0.999)) * 64.0);
    return id | (q.x << 12u) | (q.y << 18u) | (q.z << 24u);
}

var<workgroup> leans : array<vec3i, 256>;
var<workgroup> spots : array<vec3i, 256>;

@compute @workgroup_size(256)
fn splats(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
    let l = thread % CHUNK;
    let first = thread - l;
    let which = group.x * AT_ONCE + thread / CHUNK;
    let turn = turns.list[which];
    let list = turn.x & 0xfffu;
    let count = select(0u, turn.x >> 16u, which < turns.count);
    if (l < count) {
        let job = lists[list].job;
        let base = job.target_ * STRIDE;
        let h = cell_size(job.level);
        let corner = corner_of(job.at, job.level);
        let near = 0u;
        let splat = turn.y * CHUNK + l;
        let id = place[splat];
        let cell = vec3u(id & 15u, (id >> 4u) & 15u, (id >> 8u) & 15u);
        let c = vec3f(cell);
        let some = made[list].touching[block_of(cell)][0];
        var p = c + (vec3f(vec3u(id >> 12u, id >> 18u, id >> 24u) & vec3u(63u)) + 0.5) / 64.0;
        // Down to the surface: a look at the field, and a pull, until a pull is short. That is twice for most. How the surface faces
        // where the last pull ends follows from how that changed over the pull before.
        var on = -1;
        var slope = vec3f(0.0);
        var last = vec3f(0.0);
        var left = 0.0;         // how far it is still off where it ends, because it may not leave its cell by more, nor the brick
        let close = select(CLOSE, CLOSE_AFAR, job.level < FROM_AFAR);
        for (var turn_ = 0u; turn_ < 5u; turn_++) {
            let s = with_stones(list, some, near, sample(base, p), p, job.level);
            let far = s.field.xyz * (s.field.w / max(dot(s.field.xyz, s.field.xyz), 0.05));
            let pull = clamp(p - far, max(c - 0.25, vec3f(0.0)), min(c + 1.25, vec3f(15.998))) - p;
            p += pull;
            let on_by = select(0.0, clamp(dot(pull, last) / max(dot(last, last), 1e-3), -0.5, 0.5), turn_ > 0u && s.on == on);
            slope = s.field.xyz + (s.field.xyz - slope) * on_by;
            last = pull;
            on = s.on;
            left = s.field.w + dot(s.field.xyz, pull);
            if (dot(far, far) < close * close) { break; }
        }
        let n = normalize(slope + vec3f(0.0, 1e-5, 0.0));
        // The same spot on the parent: along the parent's normal to where its field is zero. All that asks the fields comes before the
        // colours: a thread that holds both at once needs twice the room, and half as many run side by side.
        var slide = 0.0;
        var way = n;
        var q = p;
        var on_there = -1;
        if (job.source != NONE) {
            // The way is kept in few bits, and it leans no further from the splat's own than they allow: how far to go is
            // measured along the way as it is kept.
            let own_way = unpack_normal(pack_normal(n, 0.0));
            var kept_way = own_way;
            for (var turn_ = 0u; turn_ < 5u; turn_++) {
                let there = elder_at(list, some, near, job, q);
                let off = q - p;
                on_there = there.on;
                if (turn_ < 3u) {       // on ground that turns faster than this can follow, the way is left as it is in the end
                    way = normalize(there.field.xyz + vec3f(0.0, 1e-5, 0.0));
                    kept_way = elder_normal(pack_elder(own_way, vec3f(0.0), way, vec3f(0.0)), own_way);
                }
                let rise = dot(there.field.xyz, kept_way);
                slide = clamp(dot(there.field.xyz, off) / max(rise, 0.05) - there.field.w / max(rise, 0.2), -SLIDE, SLIDE);
                q = p + kept_way * slide;
                let on_by = q - p - off;
                if (dot(on_by, on_by) < CLOSE_THERE * CLOSE_THERE) { break; }
            }
        }
        var bend = 0.0;
        if (on >= 0) { bend = stone_bend(lists[list].stones[on], p); }
        var elder_bend = bend;
        if (job.source != NONE) {
            elder_bend = 0.0;
            if (on_there >= 0) { elder_bend = stone_bend(lists[list].stones[on_there], q); }
        }
        let bends = pack_bend(bend, elder_bend);

        // Changed for the game: the colour is what the photographs show there, as finely as the splat is large, and for its
        // parent's look as finely as that.
        let spot = Spot(corner, p * h);
        let d = from_home(spot);
        var own = vec3f(0.03, 0.05, 0.07);
        var there = own;
        let mapped = on_map(d);
        if (mapped > 0.0) {
            let uv = map_at(d);
            let shown = shown_at(spot, uv, h);
            own = shown.own;
            there = shown.there;
        }
        if (mapped < 1.0) {
            let lean = 1.0 - dot(n, normalize(metres(spot)));
            let high = altitude(spot);
            own = mix(wild_look(spot, h, lean, high), own, mapped);
            there = mix(wild_look(spot, 2.0 * h, lean, high), there, mapped);
        }
        let colour = pack_colour(own);
        let faces = pack_normals(n, 0.93, 0.93);
        place[splat] = pack_place(p / 16.0, slide);
        look[splat] = vec2u(faces, colour | bends);
        place[elder_from(F) + splat] = pack_elder(unpack_normal(faces), unpack_colour(colour), way, there);
        leans[thread] = vec3i(n * 4096.0);
        spots[thread] = vec3i(p * 256.0);
    }
    workgroupBarrier();
    // Three threads for each of the axes: the normals' sum, and the least and the most of the places.
    if (l < 9u && count > 0u) {
        let k = l % 3u;
        let part = (turn.x >> 12u) & 7u;
        var sum = 0;
        var low = 1 << 20u;
        var high = 0;
        for (var i = 0u; i < count; i++) {
            if (l < 3u) { sum += leans[first + i][k]; }
            else { low = min(low, spots[first + i][k]); high = max(high, spots[first + i][k]); }
        }
        if (l < 3u) { made[list].parts[part].lean[k] = sum; }
        else if (l < 6u) { made[list].parts[part].low[k] = low; }
        else { made[list].parts[part].high[k] = high; }
    }
}

var<workgroup> sums : Part;
var<workgroup> least : atomic<i32>;

@compute @workgroup_size(64)
fn page(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) l: u32) {
    let list = group.x;
    let count = made[list].count;
    let full = (count + CHUNK - 1u) / CHUNK;
    if (l < 3u) {
        var sum = 0;
        var low = 1 << 20u;
        var high = 0;
        for (var k = 0u; k < full; k++) {
            sum += made[list].parts[k].lean[l];
            low = min(low, made[list].parts[k].low[l]);
            high = max(high, made[list].parts[k].high[l]);
        }
        sums.lean[l] = sum;
        sums.low[l] = low;
        sums.high[l] = high;
    }
    if (l == 0u) { atomicStore(&least, 1 << 20u); }
    workgroupBarrier();

    let sum = vec3f(f32(sums.lean[0]), f32(sums.lean[1]), f32(sums.lean[2]));
    let axis = normalize(sum + vec3f(0.0, 1e-3, 0.0));
    var mine = 1 << 20u;
    for (var k = 0u; k * CHUNK + l < count; k++) {
        mine = min(mine, i32(dot(unpack_normal(look[made[list].chunks[k] * CHUNK + l].x), axis) * 65536.0));
    }
    atomicMin(&least, mine);
    workgroupBarrier();

    if (l == 0u) {
        let job = lists[list].job;
        let h = cell_size(job.level);
        let a = vec3f(f32(sums.low[0]), f32(sums.low[1]), f32(sums.low[2])) / 256.0;
        let b = vec3f(f32(sums.high[0]), f32(sums.high[1]), f32(sums.high[2])) / 256.0;
        let close = f32(atomicLoad(&least)) / 65536.0;
        var middle = (a + b) * 0.5;
        var reach = length(b - a) * 0.5 + 1.2 + SLIDE;
        if (count == 0u) { middle = vec3f(8.0); reach = 13.9; }
        pages[job.node] = Page(
            corner_of(job.at, job.level), 16.0 * h,
            middle * h, reach * h,
            axis, select(sqrt(max(0.0, 1.0 - close * close)), 2.0, close <= 0.05 || count == 0u),
            h, count, job.level, sqrt(max(0.0, 1.0 - dot(sum, sum) / pow(4096.0 * f32(max(count, 1u)), 2.0))),
        );
    }
}
`,"../shaders/empty.wgsl":`// WHY: empties the picture store before the splats are drawn: zero is infinitely far away. The browser's own clear of a buffer
// takes twice as long: 0.09 ms against 0.04 at 1440 lines, 0.19 against 0.10 at 2160.

@group(0) @binding(0) var<storage, read_write> seen : array<vec4u>;       // two pixels each

@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) i: u32) {
    seen[(group.y * 256u + group.x) * 64u + i] = vec4u(0u);
}
`,"../shaders/field.wgsl":`// WHY: what the ground is. One recipe, used by the bricks, by the splats' colours and by the exact view,
// so the three can be compared. Positive is air, negative is solid.
//
// The field is a pyramid. A brick is 16 cells on a side; its children are 8 bricks of half the cell. A
// child is its parent, refined without any error, plus one octave of new detail that the parent was too
// coarse to hold. So every brick costs the same, whether its cells are kilometres or millimetres.
//
// A brick keeps 19 x 19 x 19 weights of a cubic B-spline, for the lattice points -1 to 17, in units of its
// own cell.
//
// The world is as large as the Earth. There a 32-bit fraction is good to half a metre only. So a place is
// never kept as metres from the middle: it is a whole number of steps of 1/256 m, and a small rest.

const CELLS     = 16;
const SIDE      = 19u;
const STRIDE    = 6860u;        // 19 cubed, and one more: an even number of halves
const WORDS     = 3430u;        // STRIDE / 2: the words a brick's weights take
const ROOT_CELL = 262144.0;     // metres
const ROOT_LOW  = vec3i(-2, -2, -2);
const ROOTS     = vec3i(4, 4, 4);
const RADIUS    = 6371000.0;    // of the world, metres. The host reads it from here
const DEEPEST   = 29u;          // cells of half a millimetre
const STEP      = 0.00390625;   // metres
const ROOT_BITS = 30u;          // a brick of level 0 is 2^30 steps wide, one of level 29 is two

const NONE = 0xffffffffu;

// The weights are kept as 16-bit floats, two to a 32-bit word: \`refine\` writes them in pairs. They are unpacked here,
// so no card needs 16-bit floats in its shaders and every card keeps the same world in the same room. \`o\` counts
// weights; the words given are those from o / 2 on.
// The half nearest to v, ties to even, as a cast to f16 rounds. Packing it is then exact however the card's own
// packing rounds. Without it, on an RTX 3080 under D3D12 the ground came out different from the one made with f16,
// a little more at each level.
fn nearest_half(v: f32) -> f32 {
    let e = max(i32((bitcast<u32>(v) >> 23u) & 0xffu) - 127, -14);     // halves below 2^-14 are spaced as there
    let step = bitcast<f32>(u32(e - 10 + 127) << 23u);                // 10 bits after the point
    return round(v / step) * step;
}
fn half_at(a: u32, o: u32) -> f32 { return unpack2x16float(a)[o & 1u]; }
fn three_at(a: u32, b: u32, o: u32) -> vec3f {
    let x = unpack2x16float(a); let y = unpack2x16float(b);
    return select(vec3f(x, y.x), vec3f(x.y, y), (o & 1u) == 1u);
}
fn four_at(a: u32, b: u32, c: u32, o: u32) -> vec4f {
    let x = unpack2x16float(a); let y = unpack2x16float(b); let z = unpack2x16float(c);
    return select(vec4f(x, y), vec4f(x.y, y, z.x), (o & 1u) == 1u);
}

fn cell_size(level: u32) -> f32 { return ROOT_CELL / f32(1u << level); }
fn corner_of(at: vec3i, level: u32) -> vec3i { return at << vec3u(ROOT_BITS - level); }

struct Spot { at : vec3i, rest : vec3f }        // steps, and metres beyond
fn metres(s: Spot) -> vec3f { return vec3f(s.at) * STEP + s.rest; }     // good to half a metre

// How high above the round world's surface, good to a millimetre: |p| - R = (|p|^2 - R^2) / (|p| + R), with
// the squares taken in whole numbers of 1/16 m, in two halves of 14 bits.
const R_WHOLE = 101936000;      // RADIUS * 16
fn altitude(spot: Spot) -> f32 {
    // First the rest becomes small too. In a brick of 500 km the way from its corner is so long that the sum at
    // the end, which is good for short ways only, was two kilometres off: the snow followed the grid of bricks.
    let steps = floor(spot.rest / STEP);
    let s = Spot(spot.at + vec3i(steps), spot.rest - steps * STEP);
    let p = s.at >> vec3u(4u);
    let hi = p >> vec3u(14u);
    let lo = p & vec3i(16383);
    let a = dot(hi, hi) - (R_WHOLE >> 14u) * (R_WHOLE >> 14u);
    let b = dot(hi, lo) - (R_WHOLE >> 14u) * (R_WHOLE & 16383);
    let c = dot(lo, lo) - (R_WHOLE & 16383) * (R_WHOLE & 16383);
    let away = length(vec3f(p));
    let whole = (f32(a) * 268435456.0 + f32(b) * 32768.0 + f32(c)) / (away + f32(R_WHOLE)) / 16.0;
    let rest = vec3f(s.at & vec3i(15)) * STEP + s.rest;
    let rise = dot(vec3f(p) / away, rest);
    return whole + rise + (dot(rest, rest) - rise * rise) * 8.0 / away;
}

fn corner_hash(c: vec3i, seed: u32) -> u32 {
    return hash((u32(c.x) * 73856093u) ^ (u32(c.y) * 19349663u) ^ (u32(c.z) * 83492791u) ^ (seed * 2654435761u));
}
// One of twelve ways a wave slopes at a lattice point, in two parts: so whoever asks for a point often can keep the first.
fn slope_of(c: vec3i, seed: u32) -> u32 { let h = corner_hash(c, seed); return (h % 12u) | (h & 48u); }
fn along_slope(way: u32, f: vec3f) -> f32 {
    let k = way & 15u;
    let u = select(f.y, f.x, k < 8u);
    let v = select(select(f.x, f.z, k >= 4u), f.y, k < 4u);
    return select(u, -u, (way & 16u) != 0u) + select(v, -v, (way & 32u) != 0u);
}
fn slope_at(c: vec3i, seed: u32, f: vec3f) -> f32 { return along_slope(slope_of(c, seed), f); }
// Gradient noise at cell c plus fraction f, about -0.9 to 0.9.
fn noise(c: vec3i, f: vec3f, seed: u32) -> f32 {
    let w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    var v : array<f32, 4>;
    for (var k = 0; k < 4; k++) {
        let o = vec3i(0, k & 1, k >> 1);
        v[k] = mix(slope_at(c + o, seed, f - vec3f(o)), slope_at(c + o + vec3i(1, 0, 0), seed, f - vec3f(o) - vec3f(1.0, 0.0, 0.0)), w.x);
    }
    return mix(mix(v[0], v[1], w.y), mix(v[2], v[3], w.y), w.z);
}
// Noise whose waves are 2^bits steps long, so 2^(bits - 8) metres. Each seed is shifted, or the waves of all
// sizes would have their zeros in the same places.
fn noise_in(s: Spot, bits: u32, seed: u32) -> f32 {
    let wave = f32(1u << bits) * STEP;
    let f = (vec3f(s.at & vec3i((1 << bits) - 1)) * STEP + s.rest) / wave + fract(f32(seed) * vec3f(0.618, 0.414, 0.732));
    let whole = floor(f);
    return noise((s.at >> vec3u(bits)) + vec3i(whole), f - whole, seed);
}

// The lie of the land, in waves of 33 km and more: where mountains are, and where it is dry. Each of these comes in two: what is
// made of the waves, and the same with the waves asked for. A small brick asks for the wide ones at its corners only (\`WIDE\`).
fn relief_of(n: vec3f) -> f32 { return smoothstep(0.02, 0.40, n.x + 0.5 * n.y + 0.35 * n.z + 0.04); }
fn relief_at(s: Spot) -> f32 { return relief_of(vec3f(noise_in(s, 27u, 11u), noise_in(s, 25u, 12u), noise_in(s, 23u, 15u))); }
fn arid_of(s: Spot, n: vec2f) -> f32 {
    let belt = (abs(normalize(metres(s)).y) - 0.40) / 0.22;
    return smoothstep(0.0, 0.3, n.x + 0.5 * n.y + 0.35 * exp(-belt * belt) - 0.12);
}
fn arid_at(s: Spot) -> f32 { return arid_of(s, vec2f(noise_in(s, 28u, 13u), noise_in(s, 24u, 14u))); }
// How rocky a place is, 0 to 1, in waves of 16 and 8 m, and more so in the mountains.
fn rockiness_of(n: vec2f, relief: f32) -> f32 { return smoothstep(-0.05, 0.30, n.x + 0.4 * n.y + 0.4 * (relief - 0.4)); }
fn rockiness(s: Spot, relief: f32) -> f32 { return rockiness_of(vec2f(noise_in(s, 12u, 91u), noise_in(s, 11u, 92u)), relief); }
// The same, for cells too large to show it.
fn rocky_on_the_whole(relief: f32) -> f32 { return smoothstep(-0.35, 0.60, 0.4 * (relief - 0.4)); }

// The coarsest shape: a ball, in metres above the ground.
fn base_height(p: vec3f) -> f32 { return length(p) - RADIUS; }

// How steep the waves are that a level adds, and how much they are ridges instead of hills. From 130 km down to
// 250 m the mountains and the plains differ; below that it is rock that matters.
// \`high\` is how high the ground lies there: valleys fill up and are smooth, peaks are rough.
fn steepness(level: u32, relief: f32, rock: f32, high: f32) -> vec2f {
    if (level >= 14u) { return vec2f(mix(0.034, 0.088, rock), 0.75 * rock); }
    let e = f32(level);
    if (level <= 3u) { return vec2f(0.0015, 0.0); }
    let wild = select(clamp((high - 100.0) / 1900.0, 0.25, 1.5), 1.0, level < 7u);
    let mountain = 0.165 * wild * exp2(-0.62 * max(0.0, 8.0 - e));
    let plain = max(0.0030, 0.042 * exp2(-0.36 * (14.0 - e)));
    return vec2f(mix(plain, mountain, relief), 0.75 * relief);
}
// Mountain ranges stand on land that is lifted as a whole. One level does it, coarse enough to hold it and fine
// enough for the shape of the ranges.
const LIFTED = 6u;              // cells of 4 km
fn lift(relief: f32) -> f32 { return 2300.0 * relief * relief; }

fn octave(n: f32, steep: vec2f) -> f32 {
    let ridge = 0.34 - abs(n) * 1.5;
    return 8.0 * steep.x * mix(n, ridge, steep.y);
}
// The octave a level adds is worked out in refine.wgsl. Its waves are 8 cells long: shorter ones would not survive on its lattice.
const DETAIL_REACH = 1.60;      // cells: no octave moves the surface further

const KEEP = 4.0;       // cells: colour waves shorter than this are left out, and twice as long ones are whole
fn kept(wave: f32, h: f32) -> vec2f {       // for cells of h, and of 2 h
    return clamp((wave / vec2f(h, 2.0 * h) - KEEP) / KEEP, vec2f(0.0), vec2f(1.0));
}

// All that a colour depends on but the slope. A splat and its parent's look share it: the noise is what costs.
// Where there are two numbers, the second is for the parent.
struct Place {
    up    : vec3f,
    relief : f32,
    sand  : f32,
    snow  : f32,
    alpine : f32,       // too high for moss
    peaks : vec2f,      // how much the snow line is blurred by peaks and valleys too small to show
    rock  : vec2f,
    beds  : vec2f,      // layers in the rock, dark to light, -1 to 1
    rust  : vec2f,      // and grey to rust
    moss  : vec2f,      // light or dark
    grain : vec2f,
}

// The wide waves of the colour, from 16 km to 16 m, each a quarter of the one before. In steps, as the power of two.
const WIDEST_TONE = 22u;
const LAST_TONE   = 12u;

// Layers of rock. They were laid down level, each as thick as it happened to be, and then tilted, folded and
// broken. So \`depth\` is not height, but how high a place lay before all that. Not all rock has layers: whole
// massifs are of one piece. Light beds are hard and dark ones soft, so the light ones stand out (refine.wgsl).

// The folds at least \`least\` steps long and shorter than \`most\`: in a small brick its corners say enough of
// the long ones. Bits, metres.
const FOLDS = array<vec2f, 4>(vec2f(20.0, 820.0), vec2f(17.0, 95.0), vec2f(14.0, 8.5), vec2f(12.0, 1.3));
fn folds(s: Spot, least: u32, most: u32) -> f32 {
    var sum = 0.0;
    for (var k = 0u; k < 4u; k++) {
        let bits = u32(FOLDS[k].x);
        if (bits >= least && bits < most) { sum += FOLDS[k].y * noise_in(s, bits, 60u + k); }
    }
    return sum;
}
// Of the rock at large: how far it has layers, 0 to 1, in waves of 8 and 1 km; and two smooth numbers whose
// zeros are faults, where one side has slipped against the other.
fn kind_of(n: vec4f) -> vec3f { return vec3f(smoothstep(-0.02, 0.16, n.x + 0.55 * n.y), n.z - 0.06, n.w + 0.05); }
fn rock_kind(s: Spot) -> vec3f { return kind_of(vec4f(noise_in(s, 21u, 71u), noise_in(s, 18u, 72u), noise_in(s, 19u, 73u), noise_in(s, 17u, 74u))); }
// From this level on a brick is small beside all waves of the land, and asks for them at its corners only.
const LAND_SMOOTH = 10u;        // it is 4 km wide, the shortest wave 33
// Every wave a brick may ask for at its corners: how long it is, in bits, and its seed. In this order: relief, dryness, the kind of
// rock, how rocky, the folds, the wide tones.
const WIDE = array<vec2u, 21>(vec2u(27u, 11u), vec2u(25u, 12u), vec2u(23u, 15u), vec2u(28u, 13u), vec2u(24u, 14u),
    vec2u(21u, 71u), vec2u(18u, 72u), vec2u(19u, 73u), vec2u(17u, 74u), vec2u(12u, 91u), vec2u(11u, 92u),
    vec2u(20u, 60u), vec2u(17u, 61u), vec2u(14u, 62u), vec2u(12u, 63u),
    vec2u(22u, 322u), vec2u(20u, 320u), vec2u(18u, 318u), vec2u(16u, 316u), vec2u(14u, 314u), vec2u(12u, 312u));
// Across a fault the beds of one side are not pushed through the slip, metres in a few: that crowded them to a cell
// apart, the field grew five times steeper than a distance, and bricks with ground in them were taken for empty (holes
// along the fault, a ragged edge against the sky). The beds of either side fade into each other instead, over a zone
// as narrow as the fault looks but no narrower than the level that cuts beds of size k can hold: four of its cells,
// in units of the noise whose zero the fault is (its slope is at most 1.5e-3 and 5.9e-3 a metre).
const SLIPS = vec2f(31.0, 8.5);         // metres, of the two faults
fn fault_zone(k: u32) -> vec2f {
    let cell = 4.0 / f32(1u << (2u * k));                               // of level 16 + 2k
    return max(vec2f(0.004, 0.008), 2.0 * cell * vec2f(1.5e-3, 5.9e-3));
}
// How far across the two faults a place lies, 0 to 1; and of each of the four sides how far its beds have slipped, and how much it
// counts there.
fn across_faults(kind: vec3f, k: u32) -> vec2f {
    let zone = fault_zone(k);
    return vec2f(smoothstep(-zone.x, zone.x, kind.y), smoothstep(-zone.y, zone.y, kind.z));
}
fn side_of(past: vec2f, j: u32) -> vec2f {
    let beyond = vec2<bool>((j & 1u) == 1u, j > 1u);
    let slip = select(vec2f(0.0), SLIPS, beyond);
    let share = select(1.0 - past, past, beyond);
    return vec2f(slip.x + slip.y, share.x * share.y);
}

const BEDS = 5u;
fn thickness(k: u32) -> f32 { return array<f32, 5>(46.0, 13.2, 3.8, 1.09, 0.31)[k]; }      // of a mean bed, metres
// A number for the bed at depth \`d\`, in beds. Each ends where it likes, so they are a fifth to nearly twice as
// thick as the mean. \`soft\` is the width of the line between two. x: -1 soft and dark to 1 hard and light,
// and few are between. y: 0 to 1, how much thinner beds show within this one.
fn bed(d: f32, seed: u32, soft: f32) -> vec2f {
    let i = floor(d);
    return between_beds(bed_of(i32(i), seed), bed_of(i32(i) + 1, seed), d - i, soft);
}
fn bed_of(i: i32, seed: u32) -> vec3f {         // where it ends, and the two numbers
    let h = hash2(bitcast<u32>(i), seed);
    let tone = unit(hash(h + 1u)) * 2.0 - 1.0;
    return vec3f(0.12 + 0.76 * unit(h), sign(tone) * sqrt(abs(tone)), unit(hash(h + 2u)));
}
fn between_beds(here: vec3f, there: vec3f, f: f32, soft: f32) -> vec2f {
    return mix(here.yz, there.yz, smoothstep(here.x - soft, here.x + soft, f));
}
// How much the beds of size k show at depth d: some thick ones are all of a piece, others finely banded.
fn banded(d: f32, k: u32) -> f32 {
    var show = 1.0;
    for (var j = 0u; j < min(k, 2u); j++) { show *= mix(0.12, 1.25, bed(d / thickness(j), 70u + j, 0.03).y); }
    return show;
}

// The beds in the colours. \`depth\`: see \`folds\`. Small ripples along every line, or the thin ones look ruled.
struct Beds { tone : vec2f, rust : vec2f }
fn blotch_at(s: Spot, land: Land) -> f32 { return land.blotch + rest(s, land, 15u, 38u) + 0.6 * rest(s, land, 13u, 37u); }
fn depth_at(s: Spot, high: f32, land: Land, h: f32) -> f32 {
    var d = high + land.fold + folds(s, 0u, land.folds_from) + land.ripple;
    if (10u <= land.from_) { d += RIPPLE * noise_in(s, 10u, 33u); }
    if (7u <= land.from_ && h < 0.1) { d += RIPPLE_FINE * noise_in(s, 7u, 35u); }
    return d;
}
fn blotched(blotch: f32, bedded: f32, h: f32) -> Beds {        // rock of one piece is blotched, not banded
    let whole = kept(32.0, h) * (1.0 - bedded);
    return Beds(whole * 0.55 * blotch, whole * 1.1 * (blotch - 0.4));
}
// They show where the rock was laid bare lately, and drown in dust and cracks elsewhere.
fn laid_bare(blotch: f32, bedded: f32) -> f32 { return bedded * mix(0.35, 1.0, smoothstep(-0.35, 0.20, blotch)); }
fn beds_kept(k: u32, h: f32) -> vec2f { return kept(1.6 * thickness(k), h); }
fn beds_at(s: Spot, high: f32, land: Land, h: f32) -> Beds {
    if (h > 16.0) { return Beds(vec2f(0.0), vec2f(0.0)); }
    let blotch = blotch_at(s, land);
    var r = blotched(blotch, land.kind.x, h);
    if (land.kind.x <= 0.0) { return r; }
    let d = depth_at(s, high, land, h);
    var weight = 0.50 * laid_bare(blotch, land.kind.x);
    for (var k = 0u; k < BEDS; k++) {
        let thick = thickness(k);
        let keep = beds_kept(k, h);
        if (keep.x <= 0.0) { break; }
        let past = across_faults(land.kind, k);
        var tone = 0.0;
        var rust = 0.0;
        for (var j = 0u; j < 4u; j++) {
            let side = side_of(past, j);
            if (side.y <= 0.0) { continue; }
            tone += side.y * bed((d + side.x) / thick, 70u + k, 0.03).x * banded(d + side.x, k);
            if (k < 2u) { rust += side.y * bed((d + side.x) / thick + RUST_LAG, 80u + k, 0.08).x; }
        }
        r.tone += keep * weight * tone;
        r.rust += keep * 0.6 * land.kind.x * rust;
        weight *= 0.88;
    }
    return r;
}
const RUST_LAG = 7.3;           // beds
// How far the beds stand out of the rock at one level, in its cells. Each size of bed is cut into the rock
// once, at the first level whose cells can hold it.
fn ledge_level(level: u32) -> i32 {
    for (var k = 0u; k < BEDS; k++) { if (level == 16u + 2u * k) { return i32(k); } }
    return -1;
}
fn ledge(s: Spot, high: f32, bent: f32, kind: vec3f, k: u32) -> f32 {
    var d = high + bent;
    if (k >= 2u) { d += RIPPLE * noise_in(s, 10u, 33u); }         // asked with \`select\`, it was paid for by the thick beds too
    return ledge_at(d, kind, k);
}
fn ledge_at(d: f32, kind: vec3f, k: u32) -> f32 {
    let past = across_faults(kind, k);
    var sum = 0.0;
    for (var j = 0u; j < 4u; j++) {
        let side = side_of(past, j);
        if (side.y > 0.0) { sum += side.y * bed((d + side.x) / thickness(k), 70u + k, 0.04).x * banded(d + side.x, k); }
    }
    return kind.x * sum * LEDGES[k];
}
const LEDGES = array<f32, 5>(0.85, 0.80, 0.70, 0.60, 0.50);
const RIPPLE = 0.30;            // metres
const RIPPLE_FINE = 0.05;

// The land at a spot. A small brick asks for the waves that are long beside it at its corners only, and the sums here hold those:
// all of at least 2^from_ steps, the folds from 2^folds_from. The shorter ones are added where they are needed (\`rest\`).
struct Land {
    relief : f32,
    arid   : f32,
    kind   : vec3f,             // of rock: \`rock_kind\`
    tone   : f32,
    fold   : f32,
    rock   : f32,               // how rocky, before \`rockiness_of\`
    blotch : f32,
    moss   : f32,
    ripple : f32,               // metres, only of those twice as long
    patch_ : f32,               // of the stones of the brick's own class
    from_  : u32,
    folds_from : u32,
}
fn land_at(s: Spot) -> Land { return Land(relief_at(s), arid_at(s), rock_kind(s), 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 99u, 99u); }
fn rest(s: Spot, land: Land, bits: u32, seed: u32) -> f32 {
    if (bits >= land.from_) { return 0.0; }
    return noise_in(s, bits, seed);
}
// At four bricks long a wave bends by a thirteenth at most between the corners, which no colour shows. The folds move the beds by metres:
// they must be sixteen bricks long.
fn land_from(level: u32) -> u32 { return ROOT_BITS + 2u - level; }
const LEAST_TONE = 5u;
fn folds_from(level: u32) -> u32 { return ROOT_BITS + 4u - level; }

fn snow_on(up: vec3f, high: f32) -> f32 {
    return high / 3200.0 + 1.5 * smoothstep(0.60, 1.0, abs(up.y));     // more than 1: all white
}

// Every wave keeps its strength whatever the size of the cells, or the contrast would change on the way.
//
// A place is worked out in steps, each from the waves it needs and no others: a splat asks for them one after the other (emit.wgsl).
fn grain_at(s: Spot, h: f32, land: Land) -> vec2f {
    var grain = vec2f(land.tone);
    for (var bits = WIDEST_TONE; bits >= LAST_TONE; bits -= 2u) {
        if (bits >= land.from_) { continue; }
        let keep = kept(f32(1u << bits) * STEP, h);
        if (keep.x <= 0.0) { break; }
        grain += keep * noise_in(s, bits, 300u + bits);
    }
    // 2 m down to 4 mm. After 0 it wraps round. The sums hold none shorter than 2^5 steps (\`FINE\`, emit.wgsl), though at the two finest
    // levels one or two more are long beside a brick: those were in neither, and a sixth of the rock's pattern went out as you knelt.
    for (var bits = min(9u, max(land.from_, LEAST_TONE) - 1u); bits < 10u; bits--) {
        let keep = kept(f32(1u << bits) * STEP, h);
        if (keep.x <= 0.0) { break; }
        grain += keep * noise_in(s, bits, 300u + bits);
    }
    return clamp(grain * 0.28, vec2f(-1.0), vec2f(1.0));
}
fn bareness_at(s: Spot, h: f32, land: Land) -> vec2f {
    let rock = vec2f(rocky_on_the_whole(land.relief));
    let keep = kept(16.0, h);
    if (keep.x <= 0.0) { return rock; }
    return mix(rock, vec2f(rockiness_of(vec2f(land.rock + rest(s, land, 12u, 91u), rest(s, land, 11u, 92u)), land.relief)), keep);
}
fn moss_at(s: Spot, h: f32, land: Land) -> vec2f {
    let keep = kept(3.0, h);
    if (keep.x <= 0.0) { return vec2f(0.5); }
    return 0.5 + keep * 0.5 * (land.moss + rest(s, land, 10u, 34u));
}
// \`high\`: how high the ground lies at the spot, in metres. Not the spot itself, which may miss the ground by a part of its cell: from
// orbit that is kilometres, and such splats shone white, in dotted rings where bricks meet.
fn place_of(s: Spot, h: f32, land: Land, high: f32, grain: vec2f, rock: vec2f, moss: vec2f, beds: Beds) -> Place {
    var r : Place;
    r.up = normalize(metres(s));
    r.relief = land.relief;
    r.grain = grain;
    r.rock = rock;
    r.moss = moss;
    r.beds = beds.tone;
    r.rust = beds.rust;
    r.sand = land.arid * (1.0 - 0.8 * land.relief);
    // Where cells are too large for the ranges to stand on lifted land, they lie lower than they will. The snow
    // knows better. Splat and parent are asked at the splat's own place, so this is one answer for both: with two,
    // the parents of one single level had the lift twice, and a white ring went round the eye.
    r.snow = snow_on(r.up, high + select(0.0, lift(land.relief), h > 1.01 * cell_size(LIFTED)));
    r.alpine = smoothstep(1300.0, 2600.0, high);
    r.peaks = land.relief * 9.5 * sqrt(vec2f(h, 2.0 * h)) / 3200.0;
    return r;
}
// All of it, from the waves themselves.
fn place_at(s: Spot, h: f32, high: f32) -> Place {
    let land = land_at(s);
    return place_of(s, h, land, high, grain_at(s, h, land), bareness_at(s, h, land), moss_at(s, h, land), beds_at(s, high, land, h));
}

// Colour in linear light, for the splat itself (0) or for its parent (1).
fn ground_colour(s: Place, n: vec3f, k: u32) -> vec3f {
    let grain = s.grain[k];
    let rock = s.rock[k];
    let sort = mix(vec3f(0.262, 0.248, 0.232), vec3f(0.318, 0.238, 0.166), 0.5 + 0.5 * clamp(s.rust[k], -1.0, 1.0));
    let stone = sort * (1.0 + 0.58 * clamp(s.beds[k], -1.3, 1.5)) * (1.0 + 0.55 * grain);
    let soil = vec3f(0.155, 0.100, 0.060) * (1.0 + 0.6 * grain);
    let moss = mix(vec3f(0.085, 0.130, 0.035), vec3f(0.175, 0.190, 0.060), s.moss[k]) * (1.0 + 0.7 * grain);
    let level = dot(n, s.up);
    let flat_ = smoothstep(0.62, 0.86, level + 0.12 * grain) * (1.0 - 0.75 * s.alpine);
    let ground = mix(mix(stone, soil, 0.35 * (1.0 - rock)), moss, flat_ * (1.0 - 0.8 * rock));
    let snow = smoothstep(0.80 - s.peaks[k], 1.05 + s.peaks[k], s.snow - 0.25 * s.peaks[k] + 0.15 * grain) * smoothstep(0.5, 0.75, level);
    let sand = vec3f(0.46, 0.35, 0.21) * (1.0 + 0.25 * grain);
    let all = mix(mix(ground, sand, s.sand * smoothstep(0.55, 0.8, level)), vec3f(0.80, 0.83, 0.88), snow);
    return clamp(all, vec3f(0.0), vec3f(1.0));
}

fn spline(t: f32) -> vec4f {
    let u = 1.0 - t;
    return vec4f(u * u * u, 3.0 * t * t * t - 6.0 * t * t + 4.0, -3.0 * t * t * t + 3.0 * t * t + 3.0 * t + 1.0, t * t * t) / 6.0;
}
fn spline_slope(t: f32) -> vec4f {
    let u = 1.0 - t;
    return vec4f(-u * u, 3.0 * t * t - 4.0 * t, -3.0 * t * t + 2.0 * t + 1.0, t * t) * 0.5;
}
`,"../shaders/filter.wgsl":`// WHY: a pixel shows the colour of a splat whose middle may lie a pixel away. Here each pixel looks at its
// neighbours' splats where they truly are, lays a small plane through their colours, and reads it at its own
// middle. A plain mean is wrong wherever the splats happen to lie more to one side, and it changes when finer
// splats take over; the plane does neither. Splats of other surfaces are left out, so edges stay sharp: those
// at another distance, and those that face another way. Distance alone is not enough: from afar a pebble's
// edge is as far away as the ground behind it, and the two ran together.

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var picture : texture_2d<f32>;
@group(0) @binding(2) var offsets : texture_2d<u32>;
@group(0) @binding(3) var smoothed : texture_storage_2d<rgba16float, write>;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
    if (id.x >= u32(F.width) || id.y >= u32(F.height)) { return; }
    let p = vec2i(id.xy);
    let own = textureLoad(picture, p, 0);
    if (own.w == 0.0 || (F.flags & NO_FILTER) != 0u) { textureStore(smoothed, id.xy, own); return; }
    let last = vec2i(i32(F.width), i32(F.height)) - 1;
    var sum = vec3f(0.0);
    var weights = 0.0;
    var lean = vec2f(0.0);          // where the splats lie on the whole
    var spread = vec3f(0.0);        // xx, xy, yy
    var along_x = vec3f(0.0);
    var along_y = vec3f(0.0);
    var lowest = own.rgb;
    var highest = own.rgb;
    // Splats more than a pixel apart must reach further to meet. Otherwise each paints a flat patch, and the
    // picture changes when finer ones take over, though surface and colour are the same.
    let here = textureLoad(offsets, p, 0);
    let apart = f32(here.x >> 24u) / 16.0;
    let facing = unpack4x8snorm(here.y).xyz;
    let wide = select(1, 2, apart > 1.15);
    let reach = max(F.blend, 0.42 * min(apart, 2.2));
    for (var y = -wide; y <= wide; y++) {
        for (var x = -wide; x <= wide; x++) {
            let step = vec2i(x, y);
            let q = clamp(p + step, vec2i(0), last);
            let c = textureLoad(picture, q, 0);
            let there = textureLoad(offsets, q, 0);
            if (abs(c.w - own.w) > 0.04 * own.w) { continue; }
            let alike = clamp((dot(facing, unpack4x8snorm(there.y).xyz) - 0.35) * 3.0, 0.0, 1.0);
            if (alike <= 0.0) { continue; }
            let word = there.x;
            let off = (vec2f(f32(word & 4095u), f32((word >> 12u) & 4095u)) / 4095.0 - 0.5) * 16.0 + vec2f(step);
            let w = (exp(-0.5 * dot(off, off) / (reach * reach)) + 1e-4) * alike;
            sum += c.rgb * w;
            weights += w;
            lean += off * w;
            spread += vec3f(off.x * off.x, off.x * off.y, off.y * off.y) * w;
            along_x += c.rgb * (off.x * w);
            along_y += c.rgb * (off.y * w);
            lowest = min(lowest, c.rgb);
            highest = max(highest, c.rgb);
        }
    }
    let mean = sum / weights;
    let m = lean / weights;
    let v = spread / weights - vec3f(m.x * m.x, m.x * m.y, m.y * m.y) + vec3f(0.03, 0.0, 0.03);
    let cx = along_x / weights - mean * m.x;
    let cy = along_y / weights - mean * m.y;
    let d = 1.0 / (v.x * v.z - v.y * v.y);
    let plane = mean - (cx * v.z - cy * v.y) * d * m.x - (cy * v.x - cx * v.y) * d * m.y;
    textureStore(smoothed, id.xy, vec4f(clamp(plane, lowest, highest), own.w));
}
`,"../shaders/forest.wgsl":`// WHY: the book-keeping of the ground, all of it on the card. A node is a brick that exists. Its children
// are a family of eight nodes, side by side, made together in one frame.
//
// Three things are handed out from stacks of free places: families, fields and chunks of 64 splats. A brick keeps its
// field only while one of its children is split, or a walker is about to need it (\`under_foot\`, choose.wgsl): a third of
// those with children. The others let it go, and it is made again when a child splits: always in one step from its
// parent's, which is kept, and from the stones it was made with, which are written down (\`Stock\`, stones.wgsl), so it comes
// back the same to the bit. HYowshi's idea (pull request 5). That is what leaves room for the ground in every direction.

override FAMILIES : u32 = 1024u;
override FIELDS   : u32 = 1024u;
override CHUNKS   : u32 = 1024u;
override MOST_KIDS : u32 = 3072u;    // bricks made in a frame, at most
override MOST_SPLITS : u32 = 384u;   // and bricks split. The jobs of those lie behind the bricks', then those of the fields made again

const ROOT_COUNT = 64u;
const BUILT = 1u;       // node state
const OPEN  = 2u;       // its children are drawn in its place
const HIDDEN = 4u;      // below the skyline: kept coarser on purpose
                        // bits 8 to 15: eighths in which a finer surface can appear
struct Node {
    at     : vec3i,     // its place among the bricks of its level
    level  : u32,
    parent : u32,       // node, or NONE
    kids   : u32,       // family, or NONE
    field  : u32,       // or NONE
    state  : u32,
    born   : f32,       // seconds
    slide  : f32,       // 0: looks like its parent. 1: looks like itself
    kin    : u32,       // of its children, a bit for each: is it open? And from bit 8: does it have children itself?
    spare  : u32,
}

struct Job {            // one field to make
    target_ : u32,      // where it goes
    source  : u32,      // the parent's field, or NONE for a root
    octant  : u32,
    level   : u32,
    at      : vec3i,
    node    : u32,
}

struct Control {
    families : atomic<i32>,     // free places
    fields   : atomic<i32>,
    chunks   : atomic<i32>,
    splits   : atomic<u32>,     // jobs this frame
    kids     : atomic<u32>,
    left     : atomic<i32>,     // families still allowed in the last bucket
    bar      : u32,             // the last bucket served
    waiting  : u32,             // families wanted but not made
    keep     : f32,             // families needed less than this are let go
    strain   : f32,             // above 1 when even that is not enough
    made     : u32,             // families since the start
    dropping : atomic<u32>,     // families already unwanted and on their way out
    wish     : array<atomic<u32>, 64>,      // families wanted, by how badly
    again    : atomic<u32>,     // fields to make again this frame
    spare0   : u32,
    spare1   : u32,
    spare2   : u32,
    stacks   : array<u32>,      // the free places: families, then fields from FAMILIES, then chunks from FAMILIES + FIELDS
}

// Ground seen at a shallow angle is pressed flat: its cells are far thinner on screen than wide. They may
// be wider then, down to about half the detail. \`slope_allows\` says by how much, from the brick's normals.
// \`spot\` is where it is seen from, as seen from the eye.
fn slope_allows(page: Page, spot: vec3f) -> f32 {
    let rel = spot - from_eye(F, page.origin) - page.centre;
    let away = length(rel);
    if (page.count == 0u || away < 2.0 * page.reach) { return 1.0; }
    return pow(clamp(dot(rel, page.axis) / away + 0.8 * page.uneven, 0.12, 1.0), 0.3);
}

// How many times too large a brick's cells look from \`spot\`, before the slope. Above 1 it should be split.
//
// Ground that streams past is not asked for detail nobody can see: while the picture of a brick moves more
// than 32 of its cells in a hundredth of a second, finer ones would be gone before they were made. It counts
// the sideways speed only, so ground straight ahead stays sharp. Walking does not reach it.
fn too_large(at: vec3i, level: u32, spot: vec3f, strain: f32) -> f32 {
    let h = cell_size(level);
    let half_ = 8.0 * h;
    let middle = from_eye(F, corner_of(at, level)) + half_ - spot;
    let off = abs(middle) - half_;
    let per_metre = F.focal / max(length(max(off, vec3f(0.0))), 0.15);
    let towards = normalize(middle + vec3f(1e-5));
    let sideways = length(F.speed - towards * dot(F.speed, towards));
    return h * per_metre / max(F.detail * strain, sideways * 0.01 * per_metre / 32.0);
}

// Is a ball in the picture, or nearly? Asked by those who want finer ground and by those who count what is late.
fn in_sight(rel: vec3f, reach: f32, ahead: vec3f) -> bool {
    let away = length(rel);
    if (away < reach * 1.5) { return true; }
    let corner = atan(length(vec2f(F.width, F.height)) * 0.5 / F.focal);
    return acos(clamp(dot(rel, ahead) / away, -1.0, 1.0)) < corner + asin(min(1.0, reach / away)) + min(0.08, 0.3 * corner);     // changed for the game: through a long lens 0.08 is ten pictures
}
`,"../shaders/hull.wgsl":`// WHY: something solid underneath. Blocks of cells that lie wholly inside the ground are drawn as plain
// cubes, depth only. Splats can leave a gap; cubes cannot. Where the hull is nearer than the splat, there
// is a gap, and it is known for certain instead of guessed.

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var<storage, read> pages : array<Page>;
@group(0) @binding(2) var<storage, read> blocks : array<u32>;

// Of the three faces that look at the eye only those that no other solid block hides: 18 corners for each cube. What an entry
// says: \`hang\`, show.wgsl.
@vertex
fn corner(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> @builtin(position) vec4f {
    let entry = blocks[i];
    if (((entry >> (22u + v / 6u)) & 1u) == 0u) { return vec4f(0.0, 0.0, 0.0, 1.0); }
    let page = pages[entry & 0x3fffffu];
    let cube = entry >> 25u;
    let unit = page.size * 0.25;
    var edge = unit;
    var b = vec3u(cube & 3u, (cube >> 2u) & 3u, cube >> 4u);
    if (cube >= 64u) { edge = 2.0 * unit; b = 2u * vec3u(cube & 1u, (cube >> 1u) & 1u, (cube >> 2u) & 1u); }
    if (cube == 72u) { edge = 4.0 * unit; }
    let low = from_eye(F, page.origin) + unit * vec3f(b);
    let axis = v / 6u;
    let q = array<vec2f, 6>(vec2f(0.0, 0.0), vec2f(1.0, 0.0), vec2f(0.0, 1.0), vec2f(0.0, 1.0), vec2f(1.0, 0.0), vec2f(1.0, 1.0))[v % 6u];
    var p = vec3f(0.0);
    p[axis] = select(0.0, 1.0, low[axis] + 0.5 * edge < 0.0);      // the face towards the eye
    // A hair wider than the cube: between two that only just meet, a few rays in a million went through.
    p[(axis + 1u) % 3u] = select(-0.002, 1.002, q.x > 0.5);
    p[(axis + 2u) % 3u] = select(-0.002, 1.002, q.y > 0.5);
    let rel = low + edge * p;
    let z = dot(rel, F.ahead);
    // Moved by the frame's shift as the splats are: in clip space that is the shift times the depth.
    return vec4f((dot(rel, F.right) * F.focal + F.shift.x * z) * 2.0 / F.width, (dot(rel, F.up) * F.focal - F.shift.y * z) * 2.0 / F.height, F.near, z);
}
`,"../shaders/mips.wgsl":`// WHY: the smaller copies of a photograph, each from the one before.
@group(0) @binding(0) var from_ : texture_2d<f32>;
@group(0) @binding(1) var even : sampler;
struct Corner { @builtin(position) at : vec4f, @location(0) uv : vec2f }
@vertex
fn corner(@builtin(vertex_index) i: u32) -> Corner {
    let uv = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
    return Corner(vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, 0.0, 1.0), uv);
}
@fragment
fn show(in: Corner) -> @location(0) vec4f { return textureSampleLevel(from_, even, in.uv, 0.0); }
`,"../shaders/nearest32.wgsl":`// WHY: what nearest64.wgsl does, for cards without 64-bit atomics (Apple's M1): the same picture, bit for bit, still in
// one pass. Whoever uses this file declares \`seen\`, an array of \`Pixel\`, cleared to zero, and binds \`ties\`.
//
// Two words cannot be written at once, and writing the number after winning on nearness tears: a splat further away,
// held up in between, puts its number over the winner's. So a number is only ever exchanged for the one that was there
// before the splat won. \`held\` is read first. If a nearer splat was here by then, the maximum says so. If it comes
// later it changes the number, and the exchange fails. A splat leaves only when it has put its number in or a nearer one
// is known, and the nearest of all knows of none. A number comes to a pixel once, so \`held\` cannot come back. No splat
// waits for another: an exchange fails only because somebody else's went through.
//
// Splat 0 would look like an empty pixel, so every number put in carries the bit \`PUT\`. Readers take it off with \`NUMBER\`.
//
// Two splats may be exactly as near, in one pixel of a thousand. The first keeps the pixel, the others go on a list, and
// ties.wgsl then gives it to the largest number, as the 64-bit maximum does.

struct Pixel { number : atomic<u32>, nearness : atomic<u32> }
struct Ties { count : atomic<u32>, list : array<array<u32, 3>> }      // pixel, number, nearness

@group(0) @binding(9) var<storage, read_write> ties : Ties;

const PUT = 0x80000000u;
// Three were the most ever seen. The end is there for a card that throws writes away without saying so: a wrong pixel
// is better than a machine that hangs.
const MOST_TRIES = 1024u;

// Atomics on two places have no order between them in WGSL. A number is below 2^30, so this is \`pixel\` and nothing else, but
// the card must have \`held\` before it knows where to look for the nearness.
fn after(pixel: u32, held: u32) -> u32 { return pixel + (held & 0x40000000u); }

fn offer(pixel: u32, id: u32, nearness: f32) {
    let key = bitcast<u32>(nearness);
    if (atomicLoad(&seen[pixel].nearness) > key) { return; }
    let number = id | PUT;
    var held = atomicLoad(&seen[pixel].number);
    let before = atomicMax(&seen[after(pixel, held)].nearness, key);
    if (before == key) {
        let k = atomicAdd(&ties.count, 1u);
        if (k < arrayLength(&ties.list)) { ties.list[k] = array<u32, 3>(pixel, number, key); }
    }
    if (before >= key) { return; }
    for (var tries = 0u; tries < MOST_TRIES; tries++) {
        let put = atomicCompareExchangeWeak(&seen[pixel].number, held, number);
        if (put.exchanged) { return; }
        held = put.old_value;
        // Read by changing nothing: a plain load may be served from a cache that has not heard of the nearer splat yet.
        if (atomicOr(&seen[after(pixel, held)].nearness, 0u) != key) { return; }
    }
}
`,"../shaders/nearest64.wgsl":`// WHY: the nearest splat wins a pixel in a single 64-bit write: nearness in the high word, the splat's number in the
// low word. Whoever uses this file declares \`seen\`, an array of \`Pixel\`, cleared to zero, which is infinitely far away.
//
// The atomics have no load and return nothing, so nothing here can wait for, or depend on, another splat.

alias Pixel = atomic<vec2u>;

fn offer(pixel: u32, id: u32, nearness: f32) { atomicStoreMax(&seen[pixel], vec2u(id, bitcast<u32>(nearness))); }
`,"../shaders/pack.wgsl":`// WHY: hands the picture to the game, which draws with WebGL and can only copy a canvas of plain bytes. Three pictures side by
// side: the colour (its square root), how far off the ground is (16 bits, as a power of two), and which way it faces.
@group(0) @binding(0) var smoothed : texture_2d<f32>;
@group(0) @binding(1) var offsets : texture_2d<u32>;
@group(0) @binding(2) var<uniform> F : Frame;

@vertex
fn corner(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
    return vec4f(f32((i << 1u) & 2u) * 2.0 - 1.0, 1.0 - f32(i & 2u) * 2.0, 0.0, 1.0);
}

@fragment
fn show(@builtin(position) at: vec4f) -> @location(0) vec4f {
    let w = i32(F.width);
    let x = i32(at.x);
    let p = vec2i(x % w, i32(at.y));
    let c = textureLoad(smoothed, p, 0);
    if (x < w) {
        let grain = (unit(hash2(u32(p.x), u32(p.y))) - 0.5) / 255.0;
        return vec4f(sqrt(max(c.rgb, vec3f(0.0))) + grain, 1.0);
    }
    if (c.w <= 0.0) { return vec4f(0.0, 0.0, 0.0, 1.0); }
    if (x < 2 * w) {
        let far = u32(clamp(log2(F.deep / c.w) / 24.0, 0.0, 1.0) * 65535.0);
        return vec4f(f32(far >> 8u) / 255.0, f32(far & 255u) / 255.0, 1.0, 1.0);
    }
    return vec4f(unpack4x8snorm(textureLoad(offsets, p, 0).y).xyz * 0.5 + 0.5, 1.0);
}
`,"../shaders/refine.wgsl":`//! uses field forest stones seattle
// WHY: makes a brick's field from its parent's. Cubic B-spline refinement is exact: without the detail
// the child holds the very same surface, which is why no seam or step can open between two levels.
//
// Changed for the game: mote (3merillon, MIT) grows a planet of its own here. In its place the levels from \`TOP_LEVEL\` to
// \`LAST_LEVEL\` take their shape straight from the measured heights of the land round Seattle, each as finely as its cells can
// hold. Below that a level adds one octave of waves as before, strong where the land is broken or wooded and none on water.

override LIST_BASE : u32 = 0u;
override HALVES : bool = false;         // two groups a brick, each with half its rows
const HALF = 182u;              // rows

@group(0) @binding(0) var<storage, read> lists : array<List>;          // each with its job
@group(0) @binding(1) var<storage, read_write> field : array<u32>;      // halves, two to a word
@group(0) @binding(2) var<uniform> F : Frame;        // only named by forest.wgsl

const ROWS  = 361u;             // of weights in a brick: SIDE * SIDE
const GROUP = 192u;             // threads: 181 make rows, two each
const NEAR  = 4.0;              // cells of the parent: further from the surface no detail will ever matter

var<workgroup> src : array<u32, 726>;           // the 11 x 11 x 11 parent weights needed, two to a word
var<workgroup> meets : atomic<u32>;             // is any of them near the surface from outside, from inside?
var<workgroup> line : array<f32, 3648>;         // the row that each thread is at
var<workgroup> corners : array<vec2f, 8>;       // at the corners of the brick: how steep the waves are, and how much they are ridges
var<workgroup> waves : array<u32, 25>;          // the slopes of the detail's waves

@compute @workgroup_size(GROUP)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) l: u32) {
    let list = LIST_BASE + select(group.x, group.x >> 1u, HALVES);
    let job = lists[list].job;
    let origin = corner_of(job.at, job.level);
    let measured = job.level >= TOP_LEVEL && job.level <= LAST_LEVEL;
    if (l < 25u) {
        let first = job.at * 2 - 1 + vec3i(0, i32(l % 5u), i32((l / 5u) % 5u));
        var row = 0u;
        for (var x = 0u; x < 5u; x++) { row |= slope_of(first + vec3i(i32(x), 0, 0), 200u + job.level) << (6u * x); }
        waves[l] = row;
    }
    if (l >= 32u && l < 40u && job.level > LAST_LEVEL) {
        let c = l - 32u;
        corners[c] = broken(Spot(corner_of(job.at + vec3i(vec3u(c & 1u, (c >> 1u) & 1u, (c >> 2u) & 1u)), job.level), vec3f(0.0)), job.level);
    }
    if (job.source != NONE) {
        let half_ = vec3u(job.octant & 1u, (job.octant >> 1u) & 1u, job.octant >> 2u) * 8u;
        let base = job.source * STRIDE;
        var sides_ = 0u;
        for (var p = l; p < 726u; p += GROUP) {
            let o = base + half_.x + 2u * (p % 6u) + SIDE * (half_.y + (p / 6u) % 11u + SIDE * (half_.z + p / 66u));
            let word = field[o >> 1u];
            let two = select(word, (word >> 16u) | (field[(o >> 1u) + 1u] << 16u), (o & 1u) == 1u);
            src[p] = two;
            let v = unpack2x16float(two);
            sides_ |= select(0u, 1u, min(v.x, v.y) < NEAR) | select(0u, 2u, max(v.x, v.y) > -NEAR);
        }
        atomicOr(&meets, sides_);
    }
    workgroupBarrier();

    // A weight is a mean of its parent's: if those are all far off on one side, so is it.
    let busy = job.source != NONE && job.level > LAST_LEVEL && atomicLoad(&meets) == 3u;
    let first = SIDE * l;
    if (HALVES) {
        let above = HALF * (group.x & 1u);
        let row = above + l;
        let mine = l < HALF && row < ROWS;
        if (mine) { row_of(job, origin, first, row, busy, measured); }
        workgroupBarrier();
        for (var o = row * SIDE + (row & 1u); mine && o < (row + 1u) * SIDE; o += 2u) {
            let i = o - above * SIDE;
            field[job.target_ * WORDS + o / 2u] = pack2x16float(vec2f(nearest_half(clamp(line[i], -60.0, 60.0)), nearest_half(clamp(line[i + 1u], -60.0, 60.0))));
        }
        return;
    }
    if (l > ROWS / 2u) { return; }
    var held = 0.0;
    for (var turn = 0u; turn < 2u; turn++) {
        let row = 2u * l + turn;
        if (row == ROWS) { field[job.target_ * WORDS + WORDS - 1u] = pack2x16float(vec2f(held, 0.0)); break; }
        row_of(job, origin, first, row, busy, measured);
        for (var x = 0u; x < SIDE; x++) {
            let v = nearest_half(clamp(line[first + x], -60.0, 60.0));
            if (((x + turn) & 1u) == 0u) { held = v; }
            else { field[job.target_ * WORDS + (row * SIDE + x) / 2u] = pack2x16float(vec2f(held, v)); }
        }
    }
}

// How steep the waves are that a level adds at a corner.
fn broken(s: Spot, level: u32) -> vec2f {
    let d = from_home(s);
    let mapped = on_map(d);
    let rough = land_there(s, 64.0).y;
    var steep = 0.060 * rough;
    if (mapped > 0.5 && level >= 15u && level <= 17u) { steep = max(steep, 0.052 * wooded(photo(map_at(d), 24.0))); }     // crowns, in waves of 64 to 16 m
    return vec2f(steep, 0.6 * rough);
}

// Makes a row of weights in \`line\`.
fn row_of(job: Job, origin: vec3i, first: u32, row: u32, busy: bool, measured: bool) {
    let yz = vec2u(row % SIDE, row / SIDE);
    if (job.source == NONE) { for (var x = 0u; x < SIDE; x++) { line[first + x] = root_at(job, vec3i(vec3u(x, yz)) - 1); } return; }
    if (measured) {
        let steps = 1 << (ROOT_BITS - 4u - job.level);
        let cell = cell_size(job.level);
        for (var x = 0u; x < SIDE; x++) {
            let at = Spot(origin + (vec3i(vec3u(x, yz)) - 1) * steps, vec3f(0.0));
            let high = altitude(at);
            var land = 0.0;
            if (high > -65.0 * cell && high < 4500.0 + 65.0 * cell) { land = land_there(at, cell).x; }
            line[first + x] = (high - land) / cell;
        }
        return;
    }
    let f = (vec2f(yz) - 1.0) / 16.0;
    let a = mix(mix(corners[0], corners[2], f.x), mix(corners[4], corners[6], f.x), f.y);
    let b = mix(mix(corners[1], corners[3], f.x), mix(corners[5], corners[7], f.x), f.y);
    var own = own_begin(yz);
    var p = parents_begin(yz);
    for (var x = 0u; x < SIDE; x++) {
        var value = parent_step(&p, x, yz);
        if (busy) {
            own_step(&own, x);
            if (abs(value) < 2.0 * NEAR) { value += octave(own_at(own, x), mix(a, b, (f32(x) - 1.0) / 16.0)); }
        }
        line[first + x] = value;
    }
}

struct Run { before : vec2f, behind : vec2f }
struct Own { ways : vec4u, t : vec2f, run : Run }
fn root_at(job: Job, i: vec3i) -> f32 {
    let g = vec3f(job.at * CELLS + i) * ROOT_CELL;
    let c = vec2f(ROOT_CELL, 0.0);
    let around = base_height(g + c.xyy) + base_height(g - c.xyy) + base_height(g + c.yxy) + base_height(g - c.yxy)
        + base_height(g + c.yyx) + base_height(g - c.yyx);
    return (2.0 * base_height(g) - around / 6.0) / ROOT_CELL;
}
fn parents_at(two: u32, yz: vec2u) -> vec2f {
    let odd = yz & vec2u(1u);
    let first = two + 6u * ((yz.x >> 1u) + 11u * (yz.y >> 1u));
    let share = select(vec3f(0.5, 0.5, 0.0), vec3f(0.125, 0.75, 0.125), odd.x == 1u);
    let deep = select(vec3f(0.5, 0.5, 0.0), vec3f(0.125, 0.75, 0.125), odd.y == 1u);
    return deep.x * parents_in(first, share, odd.x) + deep.y * parents_in(first + 66u, share, odd.x) + deep.z * parents_in(first + 132u * odd.y, share, odd.x);
}
fn parents_in(o: u32, share: vec3f, odd: u32) -> vec2f {
    return share.x * unpack2x16float(src[o]) + share.y * unpack2x16float(src[o + 6u]) + share.z * unpack2x16float(src[o + 12u * odd]);
}
fn parents_begin(yz: vec2u) -> vec4f { return vec4f(parents_at(0u, yz), parents_at(1u, yz)); }
fn parent_step(p: ptr<function, vec4f>, x: u32, yz: vec2u) -> f32 {
    if (x > 0u && (x & 3u) == 0u) { *p = vec4f((*p).zw, parents_at((x >> 2u) + 1u, yz)); }
    let q = select((*p).xyz, (*p).yzw, (x & 2u) != 0u);
    return select(q.x + q.y, 0.25 * (q.x + q.z) + 1.5 * q.y, (x & 1u) == 1u);
}
fn own_begin(yz: vec2u) -> Own {
    let i = yz + 7u;
    let o = (i.x >> 3u) + 5u * (i.y >> 3u);
    return Own(vec4u(waves[o], waves[o + 1u], waves[o + 5u], waves[o + 6u]), vec2f(i & vec2u(7u)) / 8.0, Run(vec2f(0.0), vec2f(0.0)));
}
fn own_step(own: ptr<function, Own>, x: u32) {
    if (x != 0u && (x & 7u) != 1u) { return; }
    let ways = (*own).ways >> vec4u(6u * ((x + 7u) >> 3u));
    (*own).run = Run(across(ways & vec4u(63u), (*own).t), across((ways >> vec4u(6u)) & vec4u(63u), (*own).t));
}
fn own_at(own: Own, x: u32) -> f32 { return between(own.run, f32((x + 7u) & 7u) / 8.0); }
fn fade(t: f32) -> f32 { return t * t * t * (t * (t * 6.0 - 15.0) + 10.0); }
fn between(run: Run, t: f32) -> f32 {
    return mix(run.before.x * t + run.before.y, run.behind.x * (t - 1.0) + run.behind.y, fade(t));
}
fn across(ways: vec4u, f: vec2f) -> vec2f {
    let n = ways & vec4u(15u);
    let a = select(vec4f(1.0), vec4f(-1.0), (ways & vec4u(16u)) != vec4u(0u));
    let b = select(vec4f(1.0), vec4f(-1.0), (ways & vec4u(32u)) != vec4u(0u));
    let y = vec4f(f.x, f.x - 1.0, f.x, f.x - 1.0);
    let z = vec4f(f.y, f.y, f.y - 1.0, f.y - 1.0);
    let along = select(vec4f(0.0), a, n < vec4u(8u));
    let rest = select(a * y + b * z, b * select(z, y, n < vec4u(4u)), n < vec4u(8u));
    let w = vec2f(fade(f.x), fade(f.y));
    let share = vec4f((1.0 - w.x) * (1.0 - w.y), w.x * (1.0 - w.y), (1.0 - w.x) * w.y, w.x * w.y);
    return vec2f(dot(along, share), dot(rest, share));
}
`,"../shaders/seattle.wgsl":`// WHY: the real place, in the stead of mote's invented land. The height of the ground and the photographs from above lie on a
// map of the web's kind (Mercator). A place in a brick is turned into a place on that map as a difference from Seattle's
// own, so nothing is lost to 32-bit fractions: 13 mm at worst. \`$NAME\` is filled in by programs.ts from src/geo.js.

const HOME_AT = vec3i($AT);             // Seattle, at sea level, in steps of 1/256 m from the middle of the Earth
const EAST  = vec3f($EAST);
const NORTH = vec3f($NORTH);
const UPWARD = vec3f($UP);
const SIN_ = $SIN;
const COS_ = $COS;
const TAN_ = $TAN;
const SEC_ = $SEC;
const HOME_UV = vec2f($UV);             // on the widest map, which is 1 wide
const TURN_UV = $TURN;                  // map widths a radian
const REACH = 330000.0;                 // metres: no corner of the map lies further from Seattle
const TOP_LEVEL = 3u;                   // the first level that holds the heights: cells of 33 km
const LAST_LEVEL = 12u;                 // and the last, 64 m. Finer than that nobody measured: mote's own waves go on from there
const FINEST = 19u;                     // cells of half a metre. The best photographs show 1.6 m

@group(0) @binding(20) var heights : texture_2d<f32>;           // metres, and how broken the ground is, 0 to 1
@group(0) @binding(21) var map_ : sampler;
@group(0) @binding(22) var photos_wide : texture_2d_array<f32>; // 103 m and 13 m a pixel
@group(0) @binding(23) var photos_close : texture_2d_array<f32>;        // 1.6 m a pixel: the five targets

fn from_home(s: Spot) -> vec3f { return vec3f(s.at - HOME_AT) * STEP + s.rest; }

// Where a place lies on the widest map. Good within \`REACH\`.
fn map_at(d: vec3f) -> vec2f {
    let e = dot(d, EAST);
    let n = dot(d, NORTH);
    let high = RADIUS + dot(d, UPWARD);
    let x = high * COS_ - n * SIN_;
    let q = e / x;
    let q2 = q * q;
    let round_ = q * (1.0 - q2 * (1.0 / 3.0 - q2 * (0.2 - q2 / 7.0)));
    let out = sqrt(x * x + e * e);
    let dt = (n * SEC_ - TAN_ * e * e / (out + x)) / out;
    let t = TAN_ + dt;
    let s = dt * SEC_ - TAN_ * dt * (2.0 * TAN_ + dt) / (sqrt(1.0 + t * t) + SEC_);
    let s2 = s * s;
    let rise = s * (1.0 - s2 * (1.0 / 6.0 - s2 * 0.075));
    return HOME_UV + vec2f(round_, -rise) * TURN_UV;
}

const HEIGHT_CELL = 201.0;              // metres a height stands for
fn bicubic(uv: vec2f) -> vec2f {
    let size = vec2f(textureDimensions(heights));
    let p = uv * size - 0.5;
    let i = floor(p);
    let f = p - i;
    let w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0;
    let w1 = 2.0 / 3.0 - 0.5 * f * f * (2.0 - f);
    let w3 = f * f * f / 6.0;
    let w2 = 1.0 - w0 - w1 - w3;
    let a = w0 + w1;
    let b = w2 + w3;
    let lo = (i - 0.5 + w1 / a) / size;
    let hi = (i + 1.5 + w3 / b) / size;
    return (textureSampleLevel(heights, map_, lo, 0.0).rg * a.x + textureSampleLevel(heights, map_, vec2f(hi.x, lo.y), 0.0).rg * b.x) * a.y
         + (textureSampleLevel(heights, map_, vec2f(lo.x, hi.y), 0.0).rg * a.x + textureSampleLevel(heights, map_, hi, 0.0).rg * b.x) * b.y;
}
// ---- Everywhere else nobody gave us heights: there the whole Earth's picture (7.4 km a pixel) says what is land, sea and snow, and
// where the great ranges stand is written down here. Their shape, the drift ice, the woods and the rivers are invented.
@group(0) @binding(24) var globe : texture_2d<f32>;
struct Range { a : vec3f, b : vec3f, slim : f32, high : f32 }
const RANGES = array<Range, 13>(
    Range(vec3f(0.328819, 0.536584, 0.777146), vec3f(0.253769, 0.430815, 0.866025), 57.918182, 900.0),
    Range(vec3f(0.253769, 0.430815, 0.866025), vec3f(0.150390, 0.337780, 0.929133), 63.710000, 1300.0),
    Range(vec3f(0.189058, 0.265050, 0.945519), vec3f(0.090551, 0.213325, 0.972776), 84.946667, 1050.0),
    Range(vec3f(0.111619, 0.133022, 0.984808), vec3f(0.066308, 0.135952, 0.988494), 70.788889, 500.0),
    Range(vec3f(-0.006659, -0.190693, 0.981627), vec3f(0.040335, -0.124138, 0.991445), 33.531579, 1700.0),
    Range(vec3f(-0.345924, -0.125906, 0.929776), vec3f(-0.274526, -0.230354, 0.933580), 49.007692, 1700.0),
    Range(vec3f(-0.298479, -0.382035, 0.874620), vec3f(-0.275279, -0.265834, 0.923880), 33.531579, 1900.0),
    Range(vec3f(-0.281780, -0.577734, 0.766044), vec3f(-0.298479, -0.382035, 0.874620), 31.855000, 2500.0),
    Range(vec3f(-0.348948, -0.547739, 0.760406), vec3f(-0.365677, -0.340999, 0.866025), 42.473333, 2500.0),
    Range(vec3f(-0.377218, -0.316524, 0.870356), vec3f(-0.397069, -0.220099, 0.891007), 42.473333, 3000.0),
    Range(vec3f(-0.575129, 0.238226, 0.782608), vec3f(-0.463626, 0.141745, 0.874620), 53.091667, 1900.0),
    Range(vec3f(-0.406574, 0.234736, 0.882948), vec3f(-0.286965, 0.240792, 0.927184), 24.503846, 1500.0),
    Range(vec3f(0.189288, 0.706433, 0.681998), vec3f(0.103426, 0.735913, 0.669131), 49.007692, 3400.0));
fn range_at(n: vec3f) -> f32 {
    var most = 0.0;
    for (var k = 0u; k < 13u; k++) {
        let r = RANGES[k];
        let way = r.b - r.a;
        let q = (n - r.a - way * clamp(dot(n - r.a, way) / dot(way, way), 0.0, 1.0)) * r.slim;
        most = max(most, r.high * exp(-dot(q, q)));
    }
    return most;
}
// How much of the measured map a place has: 1 on it, 0 beyond it.
fn on_map(d: vec3f) -> f32 {
    if (dot(d, d) > REACH * REACH) { return 0.0; }
    let uv = map_at(d);
    let edge = min(uv, 1.0 - uv);
    return smoothstep(0.0, 0.10, min(edge.x, edge.y));
}
// The Earth's picture in linear light, its soft coasts frayed by waves; and in w how much of it is land.
fn globe_at(s: Spot, n: vec3f, h: f32) -> vec4f {
    let a = noise_in(s, 21u, 431u);
    let b = noise_in(s, 20u, 432u);
    let e = normalize(n + vec3f(a, b, -a) * 0.0011 + vec3f(b, -a, b) * 0.0005);
    let uv = vec2f(atan2(e.y, e.x) / 6.2831853 + 0.5, 0.5 - asin(clamp(e.z, -1.0, 1.0)) / 3.14159265);
    let c = pow(textureSampleLevel(globe, map_, uv, max(0.0, log2(h / 7400.0) - 0.4)).rgb, vec3f(2.2));
    return vec4f(c, smoothstep(0.0004, 0.006, c.r + 0.6 * c.g - 0.9 * c.b));
}
// Height in metres and how broken the ground is, as cells of \`cell\` metres can hold them.
const TALL = array<f32, 10>(0.38, 0.50, 0.60, 0.46, 0.27, 0.145, 0.070, 0.033, 0.016, 0.008);        // waves of 65 km, then each half as long
fn wild_there(s: Spot, cell: f32) -> vec2f {
    let n = normalize(metres(s));
    let land = globe_at(s, n, cell).w;
    if (land <= 0.0) { return vec2f(0.0); }
    let hills = relief_at(s);
    let range_ = range_at(n);
    let tall = range_ * (0.65 + 0.35 * hills) + 130.0 + 420.0 * hills * hills;
    var sum = 0.0;
    var under = 1.0;
    for (var k = 0u; k < 10u; k++) {
        let keep = clamp((65536.0 / f32(1u << k) / cell - 3.0) / 3.0, 0.0, 1.0);
        if (keep <= 0.0) { break; }
        let ridge = 1.0 - min(1.0, abs(noise_in(s, 24u - k, 441u + k)) * 2.4);
        sum += (ridge * ridge - 0.33) * TALL[k] * under * keep;
        under = clamp((0.5 + 0.5 * under) * (0.10 + 1.45 * ridge), 0.0, 1.0);        // ridges carry ridges, valley floors stay smooth
    }
    let most = clamp(tall / 1600.0, 0.0, 1.0);
    return vec2f(max(2.0, tall * (0.42 + sum)) * smoothstep(0.15, 1.0, land), (0.08 + 0.8 * most) * land);
}
// The look of it for a cell of h, in linear light; \`lean\` is how steep it is, 0 to 1.
fn wave_in(s: Spot, bits: u32, seed: u32, h: f32) -> f32 {
    let keep = kept(f32(1u << bits) * STEP, h).x;
    if (keep <= 0.0) { return 0.0; }
    return noise_in(s, bits, seed) * keep;
}
// Plates with straight sides, 2^bits steps across: how far the nearest crack is, and a number for the plate.
fn plates(s: Spot, bits: u32, seed: u32) -> vec2f {
    let f0 = (vec3f(s.at & vec3i((1 << bits) - 1)) * STEP + s.rest) / (f32(1u << bits) * STEP);
    let c = (s.at >> vec3u(bits)) + vec3i(floor(f0));
    let f = f0 - floor(f0);
    var near_ = 9.0;
    var next = 9.0;
    var id = 0u;
    for (var k = 0; k < 27; k++) {
        let o = vec3i(k % 3, (k / 3) % 3, k / 9) - 1;
        let q = corner_hash(c + o, seed);
        let way = vec3f(o) + vec3f(f32(q & 1023u), f32((q >> 10u) & 1023u), f32((q >> 20u) & 1023u)) / 1023.0 - f;
        let far = length(way);
        if (far < near_) { next = near_; near_ = far; id = q; } else { next = min(next, far); }
    }
    return vec2f(next - near_, f32((id >> 7u) & 255u) / 255.0);
}
fn wild_look(s: Spot, h: f32, lean: f32, high: f32) -> vec3f {
    let n = normalize(metres(s));
    let g = globe_at(s, n, h);
    let a = wave_in(s, 21u, 451u, h);
    let b = wave_in(s, 19u, 452u, h);
    let c = wave_in(s, 18u, 453u, h);
    let d = wave_in(s, 17u, 454u, h);
    let e = wave_in(s, 16u, 455u, h);
    var sea = g.rgb * 0.5;
    let cold = smoothstep(0.925, 0.950, n.z + 0.012 * noise_in(s, 25u, 456u));
    if (cold > 0.0 && g.w < 1.0) {      // drift ice: floes, with open water in the cracks between them
        let open_ = smoothstep(-0.1, 0.45, noise_in(s, 25u, 457u));       // where the ice has drifted apart
        let bent = Spot(s.at, s.rest + vec3f(noise_in(s, 22u, 462u), noise_in(s, 22u, 463u), noise_in(s, 22u, 464u)) * 5200.0 + vec3f(a, b, -a) * 1500.0);
        let big = plates(bent, 23u, 458u);
        let small = plates(bent, 21u, 459u);
        let fray = 0.03 * c + 0.02 * d;
        let whole = smoothstep(0.004, 0.022, big.x + fray - 0.085 * open_ * big.y) * mix(1.0, smoothstep(0.0, 0.05, small.x + fray - 0.10 * open_), 0.35 + 0.65 * open_);
        let ice = vec3f(0.56, 0.62, 0.68) * (0.72 + 0.30 * big.y + 0.22 * small.y) * (1.0 + 0.30 * b + 0.26 * c + 0.22 * d + 0.18 * e);
        sea = mix(sea, mix(vec3f(0.012, 0.022, 0.034), ice, whole), cold);
    }
    if (g.w <= 0.0) { return sea; }
    var c0 = g.rgb;
    let white = smoothstep(0.16, 0.42, c0.g);
    let grown = smoothstep(0.02, 0.22, a + 0.55 * b + 0.45 * c + 0.3 * d - 0.05) * (1.0 - smoothstep(0.925, 0.945, n.z)) * (1.0 - smoothstep(500.0, 1100.0, high));
    c0 = mix(c0, vec3f(0.050, 0.060, 0.052), 0.72 * white * grown);                                     // northern woods in the snow
    c0 = mix(c0, vec3f(0.62, 0.66, 0.72), smoothstep(1100.0, 2000.0, high + 900.0 * b) * smoothstep(0.62, 0.72, n.z));    // high snow
    c0 = mix(c0, vec3f(0.105, 0.098, 0.092), 0.85 * smoothstep(0.10, 0.26, lean + 0.12 * c + 0.10 * d));  // bare rock where it is steep
    let river = abs(noise_in(s, 24u, 461u) + 0.30 * a + 0.10 * b + 0.05 * c);
    c0 = mix(c0, mix(vec3f(0.02, 0.03, 0.035), vec3f(0.40, 0.47, 0.54), white), 0.85 * (1.0 - smoothstep(0.004, 0.009 + h * 4e-6, river)) * (1.0 - smoothstep(150.0, 420.0, high)));
    c0 *= max(0.4, 1.0 + 0.30 * a + 0.30 * b + 0.32 * c + 0.30 * d + 0.26 * e);
    return mix(sea, c0, g.w);
}

// Height in metres and how broken the ground is, as cells of \`cell\` metres can hold them: measured on the map, invented beyond it.
fn land_there(s: Spot, cell: f32) -> vec2f {
    let d = from_home(s);
    let inside = on_map(d);
    if (inside <= 0.0) { return wild_there(s, cell); }
    let uv = map_at(d);
    let lod = log2(cell / HEIGHT_CELL);
    var own = vec2f(0.0);
    if (lod < 0.7) { own = bicubic(uv); } else { own = textureSampleLevel(heights, map_, uv, lod).rg; }
    if (inside >= 1.0) { return own; }
    return mix(wild_there(s, cell), own, inside);
}

// Of the closer photographs: corner and width on the widest map, and its layer.
const INSETS = array<vec3f, 6>($RECTS);
// A closer photograph fades in over a wide, uneven margin, as in TERR_F in world.js.
fn feather(q: vec2f, wide: f32) -> f32 {
    let edge = min(q, 1.0 - q);
    if (min(edge.x, edge.y) <= 0.0) { return 0.0; }
    let ragged = 0.018 * (sin(q.x * 41.0 + sin(q.y * 23.0) * 2.0) + sin(q.y * 37.0 + sin(q.x * 29.0) * 2.0) - 2.0);
    return smoothstep(0.0, wide, min(edge.x, edge.y) + ragged);
}
fn laid(c: vec3f, uv: vec2f, k: u32, h: f32) -> vec3f {
    let r = INSETS[k];
    let q = (uv - r.xy) / r.z;
    let a = feather(q, select(0.14, 0.2, k == 0u));
    if (a <= 0.0) { return c; }
    if (k == 0u) { return mix(c, textureSampleLevel(photos_wide, map_, q, 1u, log2(h / 12.9) - 0.4).rgb, a); }
    return mix(c, textureSampleLevel(photos_close, map_, q, k - 1u, log2(h / 1.61) - 0.4).rgb, a);
}
// How far the closer photographs cover a place: beyond them a pixel is 103 m.
fn sharp(uv: vec2f) -> f32 {
    var most = 0.0;
    for (var k = 0u; k < 6u; k++) { most = max(most, feather((uv - INSETS[k].xy) / INSETS[k].z, select(0.14, 0.2, k == 0u))); }
    return most;
}
// What the photographs show there, for a cell of h, in linear light. The game's own shading brings it up by a quarter.
fn photo(uv: vec2f, h: f32) -> vec3f {
    var c = textureSampleLevel(photos_wide, map_, uv, 0u, log2(h / 103.0) - 0.4).rgb;
    for (var k = 0u; k < 6u; k++) { c = laid(c, uv, k, h); }
    return pow(c, vec3f(2.2));
}
// The same, and where a pixel of the photograph is far larger than the splat, mote's waves carry on: they fray the soft
// edges between wood, rock and snow, and give each its grain. First for the splat, then for its parent's look.
struct Shown { own : vec3f, there : vec3f }
fn shown_at(s: Spot, uv: vec2f, h: f32) -> Shown {
    let bare = 1.0 - sharp(uv);
    if (bare <= 0.0 || h > 40.0) { return Shown(photo(uv, h), photo(uv, 2.0 * h)); }
    let a = noise_in(s, 15u, 401u);
    let b = noise_in(s, 14u, 402u);
    let c = noise_in(s, 13u, 403u);
    let d = noise_in(s, 12u, 404u);
    let keep = array<vec2f, 4>(kept(128.0, h), kept(64.0, h), kept(32.0, h), kept(16.0, h));
    let shift = vec2f(a * 90.0 + c * 34.0, b * 90.0 - c * 34.0) * bare / (RADIUS * COS_) * TURN_UV;
    let own = photo(uv + shift * keep[0].x, h);
    let there = photo(uv + shift * keep[0].y, 2.0 * h);
    let grain = (a * keep[0] * 0.30 + b * keep[1] * 0.42 + c * keep[2] * 0.46 + d * keep[3] * 0.40) * bare;
    let land = smoothstep(0.002, 0.012, own.r - 0.25 * own.b);          // none on water
    return Shown(own * max(1.0 + grain.x * land, 0.35), there * max(1.0 + grain.y * land, 0.35));
}
// Dark and green: a wood. Its crowns are waves of the ground here.
fn wooded(c: vec3f) -> f32 { return smoothstep(0.98, 1.25, c.g / max(c.r, 1e-4)) * (1.0 - smoothstep(0.06, 0.13, c.g)) * smoothstep(0.004, 0.012, c.g - 0.55 * c.b); }
`,"../shaders/shade.wgsl":`// WHY: closes gaps, then says what the winning splat of each pixel looks like. Changed for the game: mote lights the picture
// here. The game does that itself, with the sun and the air it lights everything else with (MOTE_F, src/world.js), so this
// hands on the bare colour, how far off it is and which way it faces.

struct Meter { gaps : atomic<u32>, open : atomic<u32> }

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var<storage, read> seen : array<vec2u>;
@group(0) @binding(2) var<storage, read> look : array<vec2u>;
@group(0) @binding(3) var picture : texture_storage_2d<rgba16float, write>;      // colour, and nearness
@group(0) @binding(4) var offsets : texture_storage_2d<rg32uint, write>;         // where the splat's middle is, and which way it faces
@group(0) @binding(5) var<storage, read> pages : array<Page>;
@group(0) @binding(6) var<storage, read> place : array<u32>;          // and the parent's look, from elder_from(F)
@group(0) @binding(7) var hull : texture_depth_2d;
@group(0) @binding(8) var<storage, read_write> meter : Meter;
@group(0) @binding(9) var<storage, read> drawing : DrawingRead;
@group(0) @binding(10) var<storage, read> owners : array<u32>;        // the page of each chunk, from 0
@group(0) @binding(11) var<storage, read_write> sight : array<atomic<u32>>;     // for choose.wgsl

fn near_at(p: vec2i) -> f32 { return bitcast<f32>(seen[u32(p.y) * u32(F.width) + u32(p.x)].y); }

// What a pixel shows. A pixel is a gap when the hull is nearer than its splat, or when its splat lies well
// behind nearly all its neighbours. It then takes a neighbour's splat: the furthest of those that lie in
// front, which is the surface the gap belongs to and not something passing before it.
fn settle(p: vec2i) -> vec2u {
    let row = u32(F.width);
    let hit = seen[u32(p.y) * row + u32(p.x)];
    if ((F.flags & NO_CLOSING) != 0u) { return hit; }
    let mine = bitcast<f32>(hit.y);
    let solid = textureLoad(hull, p, 0) / F.near;
    var gap = mine < solid;
    let size = vec2i(i32(F.width), i32(F.height));
    var best = hit;
    var floor_ = solid;
    if (!gap) {
        if (p.x < 1 || p.y < 1 || p.x >= size.x - 1 || p.y >= size.y - 1) { return hit; }
        var before = 0u;
        for (var k = 0; k < 9; k++) {
            if (near_at(p + vec2i(k % 3, k / 3) - 1) > mine * 1.02 + 1e-5) { before++; }
        }
        if (before < 7u) { return hit; }
        gap = true;
        floor_ = mine * 1.02 + 1e-5;
    }
    atomicAdd(&meter.gaps, 1u);
    for (var reach = 1; reach <= 3; reach++) {
        var nearness = 1e9;
        for (var y = -reach; y <= reach; y++) {
            for (var x = -reach; x <= reach; x++) {
                let q = p + vec2i(x, y);
                if (any(q < vec2i(0)) || any(q >= size)) { continue; }
                let other = seen[u32(q.y) * row + u32(q.x)];
                let n = bitcast<f32>(other.y);
                if (n > floor_ && n < nearness) { nearness = n; best = other; }
            }
        }
        if (nearness < 1e9) { return best; }
    }
    // Rare: a crack beside ground that is still coarse. Look further, in eight directions.
    for (var reach = 5; reach <= 80; reach *= 2) {
        var nearness = 1e9;
        for (var k = 0; k < 9; k++) {
            let q = p + (vec2i(k % 3, k / 3) - 1) * reach;
            if (any(q < vec2i(0)) || any(q >= size)) { continue; }
            let other = seen[u32(q.y) * row + u32(q.x)];
            let n = bitcast<f32>(other.y);
            if (n > floor_ && n < nearness) { nearness = n; best = other; }
        }
        if (nearness < 1e9) { return best; }
    }
    atomicAdd(&meter.open, 1u);
    return hit;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
    if (id.x >= u32(F.width) || id.y >= u32(F.height)) { return; }
    let at = vec2f(id.xy) + 0.5;
    let hit = settle(vec2i(id.xy)) & vec2u(NUMBER, 0xffffffffu);
    if (hit.y == 0u) {
        textureStore(picture, id.xy, vec4f(0.0));
        textureStore(offsets, id.xy, vec4u(0u));
        return;
    }
    let words = look[hit.x];
    let index = owners[hit.x / CHUNK];
    let slide = bitcast<f32>(drawing.list[index].y);
    let old = place[elder_from(F) + hit.x];
    let own = unpack_normal(words.x);
    let way = elder_normal(old, own);
    var n = own;
    var colour = unpack_colour(words.y);
    if (slide < 1.0) {
        n = normalize(mix(way, own, slide));
        colour = mix(elder_colour(old, colour), colour, slide);
    }
    if ((F.flags & SHOW_PAGES) != 0u) {
        let h = hash(index);
        colour = vec3f(unit(h), unit(hash(h)), unit(hash(h + 7u))) * 0.8 + 0.1;
    }
    // The splat's true middle, as seen from this pixel's middle, in pixels: 12 bits an axis over +-8.
    let spacing = pages[index].spacing;
    let where_ = place[hit.x];
    let rel = from_eye(F, pages[index].origin) + pages[index].size * unpack_place(where_) + way * (unpack_slide(where_) * spacing * (1.0 - slide));
    let scale = F.focal / max(dot(rel, F.ahead), F.near);
    let middle = axis_of(F) + vec2f(dot(rel, F.right), -dot(rel, F.up)) * scale;
    let off = vec2u(round(clamp((middle - at) / 16.0 + 0.5, vec2f(0.0), vec2f(1.0)) * 4095.0));
    let size = u32(clamp(spacing * scale * 16.0, 0.0, 255.0));
    textureStore(offsets, id.xy, vec4u(off.x | (off.y << 12u) | (size << 24u), pack4x8snorm(vec4f(n, 0.0)), 0u, 0u));
    // One pixel in sixteen says what it shows. A brick is some twenty pixels wide.
    if (((id.x + 4u * id.y) & 15u) == (F.turn & 15u)) { atomicStore(&sight[index], F.clock); }
    textureStore(picture, id.xy, vec4f(colour, min(bitcast<f32>(hit.y) * F.deep, 60000.0)));
}
`,"../shaders/show.wgsl":`//! uses field forest skyline
// WHY: the cut of the ground. A brick is drawn when its family is open and its own children are not. Like
// the choice itself this needs no walk down a tree: every brick looks at itself and its parent.

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var<storage, read> pages : array<Page>;
@group(0) @binding(2) var<storage, read_write> drawing : Drawing;      // footprint in metres and slide of each page
@group(0) @binding(3) var<storage, read_write> blocks : array<u32>;     // the hull's cubes: \`hang\`
@group(0) @binding(4) var<storage, read> nodes : array<Node>;
@group(0) @binding(5) var<storage, read> table : array<u32>;            // the chunks of each page, and its solid blocks
@group(0) @binding(6) var<storage, read_write> control : Control;
@group(0) @binding(7) var<storage, read_write> in_picture : InPicture;
@group(0) @binding(8) var<storage, read_write> skyline : array<atomic<i32>>;    // for the choice of the next frame

// A brick's solid blocks go on a list of their own. They are drawn first, as depth nobody sees. What that costs is the ground
// they cover, over and over: some fifty layers of them lie behind each other. But most of their faces have another solid block
// right before them, and no ray can meet those first. They are left out, and the depth is the same.
//
// Blocks are bits: x, y and z in twos from the lowest, 64 of them in two halves.
fn eighth(o: u32) -> vec2u {
    let m = 0x00330033u << (((o & 1u) * 2u) + (((o >> 1u) & 1u) * 8u));
    return select(vec2u(0u, m), vec2u(m, 0u), o < 4u);
}
fn solid_of(e: u32) -> vec2u { return vec2u(table[hull_from(F) + 2u * e], table[hull_from(F) + 2u * e + 1u]); }

// What an open brick hangs itself: not the eighths whose child is open too, for that one hangs its own, finer hull.
fn hung_by(e: u32) -> vec2u {
    let kin = nodes[e].kin;
    var keep = vec2u(0u);
    for (var o = 0u; o < 8u; o++) { if (((kin >> o) & 1u) == 0u) { keep |= eighth(o); } }
    return solid_of(e) & keep;
}

// The solid blocks that hang in the place beside brick \`e\`, one step along an axis, as if a brick of its own size held them.
// Bricks do not know their neighbours: the way leads up to the family that both belong to, and down again. Where the ground
// there is finer the answer is none: a few faces are then drawn for nothing.
fn hung_beside(e: u32, at: vec3i, axis: u32, step: i32) -> vec2u {
    var k = e;
    var rise = 0u;
    loop {
        if (k < ROOT_COUNT) { return vec2u(0u); }       // the roots do not lie in families of eight
        if (((at[axis] >> rise) & 1) != select(0, 1, step > 0)) { break; }
        k = nodes[k].parent;
        rise++;
    }
    k ^= 1u << axis;
    var there = at;
    there[axis] += step;
    var open = (nodes[k].state & OPEN) != 0u;
    while (open && rise > 0u) {
        rise--;
        let o = (there >> vec3u(rise)) & vec3i(1);
        k = nodes[k].kids * 8u + u32(o.x | (o.y << 1u) | (o.z << 2u));
        open = (nodes[k].state & OPEN) != 0u;
    }
    if (open) { return hung_by(k); }
    // Coarser there, or solid all through and never made: then the blocks of its parent hang there.
    let solid = solid_of(nodes[k].parent);
    var all_ = vec2u(0u);
    for (var o = 0u; o < 8u; o++) {
        let b = ((there * 2 + vec3i(vec3u(o & 1u, (o >> 1u) & 1u, o >> 2u))) >> vec3u(rise)) & vec3i(3);
        if (((solid[b.z >> 1u] >> u32(b.x | (b.y << 2u) | ((b.z & 1) << 4u))) & 1u) != 0u) { all_ |= eighth(o); }
    }
    return all_;
}

// An entry is a cube: the page in 22 bits, then a bit for each of the three faces towards the eye that is to be drawn, then
// which: 0 to 63 a block, from 64 an eighth of the brick, 72 all of it.
fn hang(at: u32, page: u32, faces: u32, cube: u32) {
    if (at < arrayLength(&blocks)) { blocks[at] = page | (faces << 22u) | (cube << 25u); }
}

fn hang_hull(index: u32, page: Page, n: Node) {
    let low = from_eye(F, page.origin);
    if (!in_view(F, low + page.size * 0.5, page.size * 0.8661)) { return; }
    var solid = solid_of(index);
    if ((n.state & OPEN) != 0u) { solid = hung_by(index); }
    if ((solid.x | solid.y) == 0u) { return; }
    // Along each axis the first so many blocks lie before the eye, by their middles, and are met from their far side.
    let turn = vec3u(clamp(ceil(low * -4.0 / page.size - 0.5), vec3f(0.0), vec3f(4.0)));
    // What hangs beside the brick, on its side towards the eye.
    var next : array<vec2u, 3>;
    for (var a = 0u; a < 3u; a++) {
        if ((turn[a] & 3u) == 0u) { next[a] = hung_beside(index, n.at, a, select(1, -1, turn[a] == 0u)); }
    }
    // For each axis the blocks that have a solid one right before them: the next one up for the first so many, the next one
    // down for the others.
    var hid : array<vec3u, 2>;
    for (var h = 0u; h < 2u; h++) {
        let s = solid[h];
        let up = vec3u(((s >> 1u) & 0x77777777u) | ((next[0][h] << 3u) & 0x88888888u), ((s >> 4u) & 0x0fff0fffu) | ((next[1][h] << 12u) & 0xf000f000u),
            (s >> 16u) | (select(next[2].x, solid.y, h == 0u) << 16u));
        let down = vec3u(((s << 1u) & 0xeeeeeeeeu) | ((next[0][h] >> 3u) & 0x11111111u), ((s << 4u) & 0xfff0fff0u) | ((next[1][h] >> 12u) & 0x000f000fu),
            (s << 16u) | (select(solid.x, next[2].y, h == 0u) >> 16u));
        let first = vec3u(extractBits(0xfu, 0u, turn.x) * 0x11111111u, extractBits(0xffffu, 0u, 4u * turn.y) * 0x00010001u,
            extractBits(0xffffffffu, 0u, 16u * min(max(turn.z, 2u * h) - 2u * h, 2u)));
        hid[h] = (up & first) | (down & ~first);
    }

    let bits = vec3u(1u, 2u, 4u);
    if (solid.x == 0xffffffffu && solid.y == 0xffffffffu) {
        let faces = dot(select(vec3u(0u), bits, (hid[0] & hid[1]) != vec3u(0xffffffffu)), vec3u(1u));
        if (faces != 0u) { hang(atomicAdd(&drawing.work.hull_blocks, 1u), index, faces, 72u); }
        return;
    }
    // Whole eighths as one cube each, and the blocks that are left.
    var left = array<u32, 2>(solid.x & ~(hid[0].x & hid[0].y & hid[0].z), solid.y & ~(hid[1].x & hid[1].y & hid[1].z));
    var whole : array<u32, 8>;
    var count = 0u;
    for (var o = 0u; o < 8u; o++) {
        let m = 0x00330033u << (((o & 1u) * 2u) + (((o >> 1u) & 1u) * 8u));
        let h = o >> 2u;
        if ((solid[h] & m) != m) { continue; }
        left[h] &= ~m;
        whole[o] = dot(select(vec3u(0u), bits, (hid[h] & vec3u(m)) != vec3u(m)), vec3u(1u));
        count += u32(whole[o] != 0u);
    }
    count += countOneBits(left[0]) + countOneBits(left[1]);
    if (count == 0u) { return; }
    var at = atomicAdd(&drawing.work.hull_blocks, count);
    for (var o = 0u; o < 8u; o++) {
        if (whole[o] != 0u) { hang(at, index, whole[o], 64u + o); at++; }
    }
    for (var h = 0u; h < 2u; h++) {
        for (var rest = left[h]; rest != 0u; rest &= rest - 1u) {
            let b = firstTrailingBit(rest);
            hang(at, index, dot((~hid[h] >> vec3u(b)) & vec3u(1u), bits), b + 32u * h);
            at++;
        }
    }
}

// The part of the skyline this ground makes.
fn raise(page: Page, rel: vec3f) {
    let b = bearing(rel);
    if (b.away < 2.0 * page.reach) { return; }
    // The middle of the patch lies on the ground. To its sides the ground may be lower: something off for that.
    // Ground that faces down has air under it: an arch, or a rock that leans out. One can look through there, so
    // what stands in that direction at about that distance hides nothing.
    let over = select(0u, WAYS * RINGS, dot(page.axis, normalize(-F.middle)) < -0.12);
    let top = i32(clamp(b.slope - 0.3 * page.uneven * page.reach / b.away, -30.0, 30.0) * FINE);
    let half_ = 0.4 * page.reach / b.away / 6.2831853 * f32(WAYS);
    let ring = ring_of(b.away);
    for (var w = i32(floor(b.way - half_)); w <= i32(floor(b.way + half_)); w++) {
        atomicMax(&skyline[over + (u32(w) & (WAYS - 1u)) * RINGS + ring], top);
    }
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
    let index = id.x;
    if (index >= F.pages) { return; }
    // First what tells the bricks that are neither drawn nor hang a hull: half of them in flight.
    let state = nodes[index].state;
    if ((state & BUILT) == 0u) { return; }
    let parent = nodes[index].parent;
    if (parent != NONE && (nodes[parent].state & OPEN) == 0u) { return; }
    let n = nodes[index];
    let page = pages[index];
    if ((state & OPEN) != 0u) {
        // The hull hangs on the parents of what is drawn: coarse enough to be few, close enough to be useful.
        hang_hull(index, page, n);
        return;
    }
    if (parent == NONE) { hang_hull(index, page, n); }
    if (page.count == 0u) { return; }

    let rel = from_eye(F, page.origin) + page.centre;
    let away = length(rel);
    if (parent != NONE) { raise(page, rel); }
    if ((F.flags & DRAW_EVERY_PAGE) == 0u) {
        if (!in_view(F, rel, page.reach)) { return; }
        // Every normal in the page points away from every place the page could be seen from. While it slides
        // its normals are still on their way, so it is not judged by them.
        if (n.slide >= 1.0 && dot(rel, page.axis) > page.spread * away + page.reach) { return; }
    }

    let large = too_large(n.at, n.level, vec3f(0.0), control.strain) * slope_allows(page, vec3f(0.0));
    // Not late while it still slides in for its distance: then its children are not due yet.
    let due = n.slide >= 1.0 || F.time - n.born < 0.2;
    if (large > 1.1 && due && (n.state & HIDDEN) == 0u && in_sight(rel, page.reach, F.ahead) && n.level < DEEPEST && (n.state >> 8u) != 0u) {
        atomicAdd(&drawing.work.late, 1u);
        atomicMax(&drawing.work.worst, u32(large * 100.0));
    }

    var share = 1.0;
    if ((F.flags & DRAW_EVERY_SPLAT) == 0u) {
        let pixels = page.spacing * F.focal / max(away - page.reach, F.near);
        share = clamp((pixels / F.spacing) * (pixels / F.spacing), 0.0, 1.0);
    }
    let count = clamp(u32(ceil(share * f32(page.count))), 1u, page.count);
    let footprint = F.radius * page.spacing * sqrt(f32(page.count) / f32(count));
    drawing.list[index] = vec2u(bitcast<u32>(footprint), bitcast<u32>(n.slide));
    // \`reach\` as emit.wgsl has it, less what it adds for the width of a splat, and for the slide as far as that is over.
    let middles = page.reach - page.spacing * (1.0 + SLIDE * n.slide);
    in_picture.list[atomicAdd(&drawing.work.pages, 1u)] = pack_in_picture(index, count, middles);
    atomicAdd(&drawing.work.splats, count);
}
`,"../shaders/skyline.wgsl":`// WHY: the skyline: for each of 512 directions round the eye and 64 distances, how high the ground up to there
// reaches, as a slope; and after that table another, of the ground that faces down. Of all ground in the store only an
// eighth can be seen; the rest lies behind a hill, or below the horizon. It is kept much coarser (choose.wgsl). This only
// ranks what is made and never decides what is drawn, so to be wrong here costs a little sharpness and nothing else.
//
// Each brick that is drawn raises it (show.wgsl), and the choice of the next frame goes by it. That is a frame late: the eye
// is taken to stand higher by what it flies in 0.06 s, which is more.

const WAYS = 512u;
const RINGS = 64u;
struct Bearing { way : f32, slope : f32, away : f32 }
fn bearing(rel: vec3f) -> Bearing {
    let up = normalize(-F.middle);
    let side = beside(up);
    // From a little above the eye, and more when it moves: what it is about to look over counts as seen.
    let high = dot(rel, up) - 1.0 - 0.06 * length(F.speed);
    let flat_ = vec2f(dot(rel, side[0]), dot(rel, side[1]));
    let away = max(length(flat_), 1e-3);
    return Bearing((atan2(flat_.y, flat_.x) / 6.2831853 + 0.5) * f32(WAYS), high / away, away);
}
fn ring_of(away: f32) -> u32 { return u32(clamp(log2(away) * 2.5 + 2.0, 0.0, f32(RINGS - 1u))); }
const FINE = 65536.0;           // the table holds whole numbers
`,"../shaders/splat.wgsl":`//! uses nearest
// WHY: the heart of the engine. Each splat writes the pixels it covers, and the nearest one wins: \`offer\`, in
// nearest64.wgsl or, on a card without 64-bit atomics, nearest32.wgsl.

struct Wide { corners : u32, count : atomic<u32>, first : u32, base : u32, ids : array<u32> }     // an indirect draw, and its list

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var<storage, read> pages : array<Page>;
@group(0) @binding(2) var<storage, read> drawing : DrawingRead;      // also the dispatch of this pass
@group(0) @binding(3) var<storage, read> place : array<u32>;          // and the parent's look, from elder_from(F)
@group(0) @binding(4) var<storage, read> look : array<vec2u>;
@group(0) @binding(5) var<storage, read_write> seen : array<Pixel>;
@group(0) @binding(6) var hull : texture_depth_2d;      // near / depth of the hidden solid
@group(0) @binding(7) var<storage, read_write> wide : Wide;             // splats left to wide.wgsl

@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) i: u32) {
    let batch = group.y * 256u + group.x;
    if (batch >= drawing.work.batches) { return; }
    let entry = drawing.list[F.pages + batch];
    if (i > (entry.y >> 24u)) { return; }
    let index = entry.x;
    let draw = drawing.list[index];
    let id = (entry.y & 0xffffffu) * CHUNK + i;
    let word = place[id];
    var rel = from_eye(F, pages[index].origin) + pages[index].size * unpack_place(word);
    // On its way from its parent's surface to its own.
    let slide = bitcast<f32>(draw.y);
    var normal = unpack_normal(look[id].x);
    if (slide < 1.0) {
        // It turns as it goes. Discs that already lean like the new stone stand on the ground like little walls.
        let way = elder_normal(place[elder_from(F) + id], normal);
        rel += way * (unpack_slide(word) * pages[index].spacing * (1.0 - slide));
        normal = normalize(mix(way, normal, slide));
    }
    let z = dot(rel, F.ahead);
    let footprint = bitcast<f32>(draw.x);
    // Ground that is still coarse may lie close: splats wider than the screen, or with their middle behind the
    // eye. A loop over their pixels would hold up everything, and leaving them out left holes at your feet.
    if (z < footprint || footprint * F.focal > F.widest * z) {
        if (z + footprint > F.near) {
            let w = atomicAdd(&wide.count, 1u);
            if (w < arrayLength(&wide.ids)) { wide.ids[w] = id; }
        }
        return;
    }
    let scale = F.focal / z;
    let at = axis_of(F) + vec2f(dot(rel, F.right), -dot(rel, F.up)) * scale;
    let r = footprint * scale;
    let size = vec2i(i32(F.width), i32(F.height));
    let row = u32(size.x);

    let home = vec2i(floor(at));
    let on_screen = all(home >= vec2i(0)) && all(home < size);
    // Behind something solid: nothing it could write would be seen.
    if (on_screen && textureLoad(hull, home, 0) * z > F.near) { return; }

    // Smaller than a pixel's corner: exactly one pixel, the one it falls in.
    if (r < 0.7072) {
        if (on_screen) { offer(u32(home.y) * row + u32(home.x), id, 1.0 / z); }
        return;
    }

    // Wider: a disc lying on the surface, bent if that is. Each pixel's ray meets it, which gives the true
    // outline and the true depth at that pixel. There is no second, rounder shape for small splats:
    // one stood further out at the edge of a marble, and the marble shrank where the two met.
    // One that faces away is not seen, unless it is bent and lies just over the edge: then its near side is.
    let bend = unpack_bend(look[id].y, slide) / pages[index].spacing;
    let far2 = dot(rel, rel);
    let d = dot(normal, rel);
    if (d >= min(bend * footprint, 1.0) * sqrt(far2)) { return; }

    // The pixels it can reach. A disc lies in a plane: ground seen at a shallow angle covers a thin ellipse, a third of the
    // square round it. A bent one sinks below its plane, by up to half its bend times the square of its reach.
    let side = vec2f(dot(rel, F.right), dot(rel, F.up));
    let n = vec2f(dot(normal, F.right), dot(normal, F.up));
    let n_ahead = dot(normal, F.ahead);
    let tilt = side / z;
    let faces = n - tilt * n_ahead;
    let sunk = 0.5 * bend * footprint;
    let nearest = z - footprint * (sqrt(max(0.0, 1.0 - n_ahead * n_ahead)) + sunk * abs(n_ahead));
    let across = sqrt(max(vec2f(0.0), 1.0 + tilt * tilt - faces * faces)) + sunk * abs(faces);
    let reach = min(vec2f(r), across * footprint * F.focal / nearest * 1.001 + 0.002);
    let lo = max(vec2i(ceil(at - reach - 0.5)), vec2i(0));
    let hi = min(vec2i(floor(at + reach - 0.5)), size - 1);

    // What \`meet_splat\` (common.wgsl) works out for a ray, written as sums from the splat's own middle on the screen, where all of
    // it is known: a third of the work for each pixel. And it is nearer the truth, for the small differences between two places of
    // one splat are no longer taken from two large numbers: seen at a shallow angle, some took pixels three times as far out as
    // they reach. \`way\`: from the middle to the pixel, as a slope. \`g\`: how much nearer the surface is there, in 1 / metres.
    let nearness = 1.0 / z;
    let step = 1.0 / F.focal;
    let k = bend * far2 - 2.0 * d;
    let turn = bend * side - n;
    let rise = 2.0 * nearness * (bend * d * side - (bend * far2 - d) * n);
    let base = d * nearness;
    let wide_ = max(hi - lo + 1, vec2i(0));
    var p = lo;
    // One loop, not two: the threads of a batch then wait for the one with most pixels, not for the most rows and in each row
    // for the most pixels.
    for (var left = wide_.x * wide_.y; left > 0; left--) {
        let pixel = p;
        p.x++;
        if (p.x > hi.x) { p = vec2i(lo.x, p.y + 1); }
        let way = vec2f(f32(pixel.x) + 0.5 - at.x, at.y - f32(pixel.y) - 0.5) * step;
        var g = dot(way, n) / d;
        if (bend > 0.0) {
            let turned = dot(way, turn);
            let under = base * base + dot(way, rise) + turned * turned - bend * k * dot(way, way);
            if (under < 0.0) { continue; }
            g = (turned + sqrt(under) + base) / k;
        }
        let there = nearness + g;
        let off = vec3f(way - side * g, z * g);
        // No splat may take a pixel whose middle it misses, not even the one its own middle is in: that put
        // teeth on every outline, and they jumped whenever detail changed.
        if (dot(off, off) <= footprint * footprint * there * there) {
            offer(u32(pixel.y) * row + u32(pixel.x), id, there);
        }
    }
}
`,"../shaders/stones.wgsl":`// WHY: stones of every size, from boulders to grit, by one rule. Stones come in classes, one for each level
// of bricks, and a class is scattered on a grid of its own: a place, a size, a lean and a tint for each grid
// cell, worked out from the cell's numbers alone. So every brick that meets a stone finds the same stone.
//
// A class first shows at its own level, where its stones are about two cells in radius, half sunk. For three
// levels it is a true shape beside the ground. Then the ground swallows it (refine.wgsl), and from there on it
// gets finer detail like any other ground. Classes too small to show are still seen as a tint: see \`skin\`.

const BIGGEST  = 17u;           // radius up to 5 m
const SMALLEST = 28u;           // radius from 1.3 mm
const SWALLOWED = 3u;           // levels after its own at which the ground takes a class in
const APART    = 8;             // grid, in cells of the class's own level: four places along a brick of the level before
const LEAST_R  = 1.4;           // radius, in the same cells
const MOST_R   = 3.0;
const STAND    = 1.9;           // cells a new stone may stand out of the ground at most
const HIGHEST  = 8.0 * STAND;   // and one just before the ground swallows it, three levels later
const ROOM_    = 80u;           // stones in a list
const ROOM_FAR = 36u;           // of these, for large ones
const PERCHED  = 0.15;          // of the stones that would lie on a larger one, this share does
const COVERS   = 0.16;          // of the ground, if every place of one class is taken

struct Stone {                  // lengths in cells of the brick, measured from its corner
    at    : vec3f,
    bound : f32,                // no part is further from \`at\`
    x     : vec3f,              // three rows that turn the stone into a ball of radius 1
    power : f32,                // 2: round. 4: a block with rounded edges
    y     : vec3f,
    tint  : f32,
    z     : vec3f,
    size  : u32,                // its class
}
struct List {                   // of one brick being made: the job that makes it, and the stones that touch it
    job   : Job,
    near  : u32,                // from the front: stones that still have a shape of their own
    far   : u32,                // from the back: larger ones, long part of the ground, kept for their colour
    lost  : u32,
    kids  : u32,                // of a brick that is split: the first list of its children, and how many, from bit 16
    stones : array<Stone, ROOM_>,
}

struct Part { lean : array<i32, 3>, low : array<i32, 3>, high : array<i32, 3> }     // of a chunk: its normals summed up, and how far its splats reach
const BEDS_KEPT = 16u;          // of each kind, round the one that the ground cuts in the brick's middle
struct Made {                   // what refine.wgsl and the steps of emit.wgsl leave for each other, of each brick being made
    // The waves of the land that are long beside the brick, at its corners. See \`Land\`, field.wgsl: relief, dryness, tone, folds; the
    // kind of rock, and how rocky; blotches, moss, ripples, patches of stones.
    lands : array<vec4f, 8>,
    kinds : array<vec4f, 8>,
    tints : array<vec4f, 8>,
    beds  : array<u32, 144>,    // \`bed_in\`, emit.wgsl
    // For each block of 4 x 4 x 4 cells a bit for each of the first 32 stones that a splat of it can meet, with all the way it
    // may be pulled and slide: of those with a shape of their own, then of the larger ones. Two threads write the two halves, and
    // one part of a vector cannot be written alone on every card.
    touching : array<array<u32, 2>, 64>,
    chunks : array<u32, 8>,
    parts : array<Part, 8>,
    count : u32,                // of its splats
    rock  : u32,                // 1: has beds. 2: with a fault in them
    deep  : f32,                // how deep the ground in its middle lies in the beds, metres
    spare : u32,
}
// What a brick keeps of its stones once it is split, so that nobody needs its field for them (field.wgsl).
const ON_IT = 28u;              // room for those that stand on it. The most counted was 23
const GROWN = 5u;               // and for those its field was made with. In 0.9 million fields it was never more than 4
struct Stand {                  // one that stands on its ground, of the class one level finer. In cells of the class
    at    : vec3f,              // where, from the corner of its grid cell
    r     : f32,                // its radius
    n     : vec3f,              // the way the ground faces there
    power : f32,
}
struct Stock {                  // of a family's parent
    there : vec2u,              // which of its 64 grid cells hold one, in the order they are kept
    grown : u32,
    lost  : u32,                // for want of room
    stands : array<Stand, ON_IT>,        // not packed: rounded to 16 bits, 41 holes at your feet where these leave 28
    stones : array<Stone, GROWN>,       // as they were in the list its field was made with
}

// Distance to a stone in cells, and the way out.
fn stone_at(s: Stone, p: vec3f) -> vec4f {
    let d = p - s.at;
    let q = vec3f(dot(s.x, d), dot(s.y, d), dot(s.z, d));
    let a = max(abs(q), vec3f(1e-3));
    let w = pow(a, vec3f(s.power - 1.0));
    let sum = dot(w, a);
    let k = pow(sum, 1.0 / s.power);
    let g = w * select(vec3f(-1.0), vec3f(1.0), q >= vec3f(0.0)) * (k / sum);
    let out = s.x * g.x + s.y * g.y + s.z * g.z;
    let l = length(out);
    return vec4f(out / l, (k - 1.0) / l);
}

// How far from its centre a stone can still be nearer than \`than\`: beyond this \`stone_at\` need not be asked, and it is the
// dearest thing in making ground. Its distance is how far p lies past the surface, times how squarely the surface faces p.
// Over 48 million shapes and ways the surface never lay further out than 1.13 bounds, and that was never less than 0.579.
fn stone_within(bound: f32, than: f32) -> f32 { return 1.14 * bound + 0.01 + select(than, 1.75 * than, than > 0.0); }

// How sharply a stone bends at a point of its surface, 1 / radius in cells: the sharper of its two ways.
fn stone_bend(s: Stone, p: vec3f) -> f32 {
    let n = stone_at(s, p).xyz;
    let side = beside(n);
    let step = 0.12 * s.bound;
    let a = dot(stone_at(s, p + side[0] * step).xyz - n, side[0]);
    let b = dot(stone_at(s, p + side[1] * step).xyz - n, side[1]);
    return clamp(max(a, b) / step, 0.0, 1.0);
}

// How many of the places of a class are taken, by the kind of ground. Moss hides small ones, snow all but the largest.
// In two steps, for the first is the same for every class: how much of the ground is moss, what the bare part of it holds of
// any class, and how much is snow.
fn stone_grounds(rock: f32, sand: f32, snow: f32) -> vec3f {
    let white = smoothstep(0.80, 1.05, snow);
    return vec3f((1.0 - white) * (1.0 - sand) * (1.0 - rock), (1.0 - white) * mix(0.75 * rock, 0.22, sand), white);
}
fn stone_kinds(size: u32) -> vec3f {
    let i = f32(size);
    return smoothstep(14.5, 24.0, i) * vec3f(0.30 * (1.0 - smoothstep(24.5, 27.5, i)), 1.0, 0.35 * (1.0 - smoothstep(19.5, 22.5, i)));
}
fn stone_share(size: u32, rock: f32, sand: f32, snow: f32) -> f32 { return dot(stone_kinds(size), stone_grounds(rock, sand, snow)); }
// No kind of ground has more of them than this. A thousandth is added for rounding: what this refuses, \`stone_share\` would.
fn most_share(size: u32) -> f32 { return 0.75075 * smoothstep(14.5, 24.0, f32(size)); }
// Stones lie in patches.
const PATCH_BITS = ROOT_BITS + 2u;
fn patch_of(n: f32) -> f32 { return clamp(1.0 + 1.6 * n, 0.0, 2.0); }
fn stone_patch(s: Spot, size: u32) -> f32 { return patch_of(noise_in(s, PATCH_BITS - size, 400u + size)); }       // in waves of 64 of its cells
`,"../shaders/ties.wgsl":`// WHY: splats that are exactly as near as the one that has the pixel: the largest number gets it, so the picture does not
// hang on who came first. Only after nearest32.wgsl, when every splat has been written.

struct Pixel { number : atomic<u32>, nearness : atomic<u32> }
struct Ties { count : u32, list : array<array<u32, 3>> }      // pixel, number, nearness

@group(0) @binding(0) var<storage, read_write> seen : array<Pixel>;
@group(0) @binding(1) var<storage, read> ties : Ties;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
    if (id.x >= min(ties.count, arrayLength(&ties.list))) { return; }
    let tie = ties.list[id.x];
    // Something nearer may have come since.
    if (atomicLoad(&seen[tie[0]].nearness) == tie[2]) { atomicMax(&seen[tie[0]].number, tie[1]); }
}
`,"../shaders/wide.wgsl":`//! uses nearest
// WHY: splats many pixels wide, drawn by the triangle hardware instead of a loop. They appear when ground is
// close and still coarse. Each is a square around the disc; the pixels inside write to the same
// picture as all others (\`offer\`), so the nearest still wins.

struct Wide { corners : u32, count : u32, first : u32, base : u32, ids : array<u32> }

@group(0) @binding(0) var<uniform> F : Frame;
@group(0) @binding(1) var<storage, read> pages : array<Page>;
@group(0) @binding(2) var<storage, read> drawing : DrawingRead;
@group(0) @binding(3) var<storage, read> owners : array<u32>;         // the page of each chunk, from 0
@group(0) @binding(4) var<storage, read> place : array<u32>;          // and the parent's look, from elder_from(F)
@group(0) @binding(5) var<storage, read> look : array<vec2u>;
@group(0) @binding(6) var<storage, read> wide : Wide;
@group(0) @binding(7) var<storage, read_write> seen : array<Pixel>;
@group(0) @binding(8) var hull : texture_depth_2d;

struct Disc {
    @builtin(position) at : vec4f,
    @location(0) @interpolate(flat) rel : vec3f,
    @location(1) @interpolate(flat) normal : vec3f,
    @location(2) @interpolate(flat) radius : f32,
    @location(3) @interpolate(flat) id : u32,
    @location(4) @interpolate(flat) bend : f32,
}

@vertex
fn corner(@builtin(vertex_index) v: u32, @builtin(instance_index) i: u32) -> Disc {
    let id = wide.ids[i];
    let index = owners[id / CHUNK];
    let page = pages[index];
    let word = place[id];
    let slide = bitcast<f32>(drawing.list[index].y);
    let own = unpack_normal(look[id].x);
    let way = elder_normal(place[elder_from(F) + id], own);
    let normal = normalize(mix(way, own, slide));
    let rel = from_eye(F, page.origin) + page.size * unpack_place(word) + way * (unpack_slide(word) * page.spacing * (1.0 - slide));
    let radius = bitcast<f32>(drawing.list[index].x);
    let q = array<vec2f, 6>(vec2f(-1.0, -1.0), vec2f(1.0, -1.0), vec2f(-1.0, 1.0), vec2f(-1.0, 1.0), vec2f(1.0, -1.0), vec2f(1.0, 1.0))[v];

    var low = vec2f(-1.0);
    var high = vec2f(1.0);
    let z = dot(rel, F.ahead);
    if (z > radius * 1.05 + F.near) {       // wholly in front: a tighter square, from its nearest and furthest depth
        let side = vec2f(dot(rel, F.right), dot(rel, F.up));
        let scale = 2.0 * F.focal / vec2f(F.width, F.height);
        let a = (side - radius) * scale;
        let b = (side + radius) * scale;
        let shifted = vec2f(2.0 * F.shift.x / F.width, -2.0 * F.shift.y / F.height);
        low = max(low, min(a / (z - radius), a / (z + radius)) + shifted);
        high = min(high, max(b / (z - radius), b / (z + radius)) + shifted);
    }
    var out: Disc;
    if (i >= arrayLength(&wide.ids)) { out.at = vec4f(2.0, 2.0, 2.0, 1.0); return out; }
    out.bend = unpack_bend(look[id].y, slide) / page.spacing;
    out.at = vec4f(mix(low, high, q * 0.5 + 0.5), 0.5, 1.0);
    if (dot(normal, rel) >= min(out.bend * radius, 1.0) * length(rel) || any(low >= high)) { out.at = vec4f(2.0, 2.0, 2.0, 1.0); }      // faces away, or out of sight
    out.rel = rel;
    out.normal = normal;
    out.radius = radius;
    out.id = id;
    return out;
}

// At a triangle's edge the card also runs pixels outside it, whose writes are thrown away. They cover nothing and leave
// at once: in nearest32.wgsl one would try for ever to put its number in, and hang the card.
@fragment
fn show(in: Disc, @builtin(sample_mask) covered: u32) {
    if (covered == 0u) { return; }
    let ray = F.ahead + (F.right * (in.at.x - axis_of(F).x) + F.up * (axis_of(F).y - in.at.y)) / F.focal;
    let t = meet_splat(in.rel, in.normal, in.bend, in.radius, ray);
    if (t < F.near) { return; }
    let p = vec2u(in.at.xy);
    if (textureLoad(hull, p, 0) * t > F.near) { return; }
    offer(p.y * u32(F.width) + p.x, in.id, 1.0 / t);
}
`});function x(e){let n=b[`../shaders/${e}.wgsl`];if(n===void 0)throw Error(`no shader file ${e}.wgsl`);return e===`seattle`?n.replace(/\$([A-Z]+)/g,(e,n)=>t[n]??e):n}var S=x(`common`),C={asked:0,made:0};function w(e){return C.asked++,e.finally(()=>{C.made++})}function T(e,t,n=[],r=e=>e){let i=r(x(t)),a=(/^\/\/! uses (.+)$/m.exec(i)?.[1]?.trim().split(/\s+/)??[]).map(t=>t===`nearest`?`nearest${e.atomics64?64:32}`:t),o=[{name:`enable`,text:(a.includes(`nearest64`)?[...n,`atomic_vec2u_min_max`]:n).map(e=>`enable ${e};
`).join(``)},...[`common`,...a,t].map(e=>({name:`${e}.wgsl`,text:e===t?i:x(e)}))],s=e.device.createShaderModule({label:t,code:o.map(e=>e.text).join(``)});return{module:s,read:w(s.getCompilationInfo()).then(({messages:e})=>{let t=e.filter(e=>e.type===`error`);if(t.length!==0)throw Error(t.map(e=>{let t=e.lineNum;for(let n of o){let r=n.text.split(`
`).length-1;if(t<=r)return`${n.name}:${t}:${e.linePos} ${e.message}`;t-=r}return e.message}).join(`
`))})}}async function E(e,t){let n=w(t);return n.catch(()=>void 0),await e,n}async function D(e,t,n={}){let{module:r,read:i}=T(e,t,n.enable,n.change),a=n.entry??`main`;return E(i,e.device.createComputePipelineAsync({label:`${t}.${a}`,layout:n.layout??`auto`,compute:{module:r,entryPoint:a,constants:{...n.constants}}}))}async function O(e,t,n,r){let{module:i,read:a}=T(e,t,n);return E(a,e.device.createRenderPipelineAsync({label:t,layout:`auto`,vertex:{module:i,entryPoint:`corner`},...r(i)}))}function k(e,t,...n){let r=[];return n.forEach((e,t)=>{e!==null&&r.push({binding:t,resource:e instanceof GPUBuffer?{buffer:e}:e})}),e.device.createBindGroup({layout:t.getBindGroupLayout(0),entries:r})}function A(e,t,n,...r){let i=Object.entries(n).map(([e,t])=>({binding:Number(e),resource:t}));return r.forEach((e,t)=>{e&&i.push({binding:t,resource:{buffer:e}})}),e.device.createBindGroup({layout:t.getBindGroupLayout(0),entries:i})}var j=6,M=`present`,ee=.06,N=class{mean=new Map;onFrame=null;onWhole=null;set;resolve;slots;slot=null;each=!0;constructor(e,t=40){let n=t*16;this.set=e.timed?e.device.createQuerySet({type:`timestamp`,count:t*2}):null,this.resolve=e.timed?e.device.createBuffer({label:`times`,size:n,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}):null,this.slots=e.timed?Array.from({length:j},()=>({buffer:e.device.createBuffer({label:`times back`,size:n,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),names:[],busy:!1})):[]}begin(e){this.slot=e||this.onWhole?this.slots.find(e=>!e.busy)??null:null,this.each=e,this.slot&&(this.slot.names=[])}pass(e){if(!this.slot||!this.set)return{};if(!this.each){let t=this.slot.names.length===0;return t&&this.slot.names.push(`whole`),e===M?{timestampWrites:{querySet:this.set,endOfPassWriteIndex:1}}:t?{timestampWrites:{querySet:this.set,beginningOfPassWriteIndex:0}}:{}}let t=this.slot.names.push(e)-1;return{timestampWrites:{querySet:this.set,beginningOfPassWriteIndex:t*2,endOfPassWriteIndex:t*2+1}}}end(e){if(!this.slot||!this.set||!this.resolve||this.slot.names.length===0)return;let t=this.slot.names.length*16;e.resolveQuerySet(this.set,0,this.slot.names.length*2,this.resolve,0),e.copyBufferToBuffer(this.resolve,0,this.slot.buffer,0,t)}collect(){let e=this.slot;this.slot=null,e&&e.names.length!==0&&(e.busy=!0,e.buffer.mapAsync(GPUMapMode.READ,0,e.names.length*16).then(()=>{let t=new BigUint64Array(e.buffer.getMappedRange(0,e.names.length*16)),n=new Map;e.names.forEach((e,r)=>{let i=Number(t[r*2+1]-t[r*2])/1e6;i>=0&&i<1e3&&n.set(e,(n.get(e)??0)+i)});let r=Number(t[e.names.length*2-1]-t[0])/1e6;if(e.buffer.unmap(),e.busy=!1,r>0&&r<1e3&&this.onWhole?.(r),e.names[0]!==`whole`){for(let[e,t]of n){let n=this.mean.get(e);this.mean.set(e,n===void 0?t:n+(t-n)*ee)}this.onFrame?.(n)}},()=>{e.busy=!1}))}};Number(/const RADIUS\s*=\s*([\d.]+)/.exec(x(`field`))[1]);var te=Number(/const STEP\s*=\s*([\d.]+)/.exec(x(`field`))[1]),P=Number(/const WORDS\s*=\s*(\d+)/.exec(x(`field`))[1])*4,ne=64,re=64,ie=320,ae=96,oe=1808,F=512,I={families:57344,fields:24576,chunks:983040};function L(e){let t=t=>Math.round(t*e/64)*64;return{families:t(I.families),fields:t(I.fields),chunks:t(I.chunks)}}function R(e){let t=Math.min(e.maxStorageBufferBindingSize,e.maxBufferSize),n=(t/P-3456)/I.fields,r=t/512/I.chunks,i=e.maxComputeWorkgroupsPerDimension*64/I.chunks;return Math.floor(Math.min(n,r,i)*10)/10}async function z(e,t,n=L(Math.min(2,R(e.device.limits))),r=!1){let{device:i}=e,{families:a,fields:s,chunks:c}=n,l={from:s+3456,places:r?Math.round(a*.75):0},u=a*8,d=c*ne,f=x(`stones`),p=(e,t)=>v(e===`common`?S:x(e),t).size,m=0,h=(e,t,n=0)=>(m+=t,i.createBuffer({label:e,size:t,usage:GPUBufferUsage.STORAGE|n})),{COPY_SRC:g,COPY_DST:_,INDIRECT:y}=GPUBufferUsage,b=v(f,`Stone`).size,C=p(`forest`,`Job`)+16+b*80,w=e=>Number(RegExp(`const ${e}\\s*=\\s*(\\d+)u`).exec(f)[1]),T=16+v(f,`Stand`).size*w(`ON_IT`)+b*w(`GROWN`);i.pushErrorScope(`out-of-memory`);let E={nodes:h(`nodes`,u*p(`forest`,`Node`),g),stock:h(`stock`,Math.min(16,T)),plans:h(`plans`,ae+u*4,y),control:h(`control`,ie+(a+s+c)*4,g),pages:h(`pages`,u*p(`common`,`Page`)),table:h(`chunk table`,c*4+u*32+u*8,g),skyline:h(`skyline`,2*F*64*4+Math.ceil(a/16)*4,_),lists:h(`lists`,4224*C),made:h(`bricks being made`,3072*oe),place:h(`place`,d*8),look:h(`look`,d*8),field:h(`field`,(l.from+l.places)*P)},O=i.popErrorScope(),j={FAMILIES:a,FIELDS:s,CHUNKS:c,MOST_KIDS:3072,MOST_SPLITS:384},M=i.createBindGroupLayout({label:`choose`,entries:Array.from({length:9},(e,t)=>({binding:t,visibility:GPUShaderStage.COMPUTE,buffer:{type:t===0?`uniform`:`storage`}}))}),ee=i.createPipelineLayout({label:`choose`,bindGroupLayouts:[M]}),N=t=>D(e,`choose`,{entry:t,constants:j,layout:ee}),I=t=>D(e,`refine`,{constants:t}),z=Promise.all([I({}),I({LIST_BASE:3072,HALVES:1}),I({LIST_BASE:3456,HALVES:1}),D(e,`emit`,{entry:`cells`,constants:j}),D(e,`emit`,{entry:`splats`}),D(e,`emit`,{entry:`page`}),N(`init`),N(`skyline_out`),N(`choose`),N(`govern`),N(`retire`),N(`accept`),N(`resolve`),N(`order`),N(`commit`),D(e,`show`,{constants:j})]);if(z.catch(()=>void 0),await O){for(let e of Object.values(E))e.destroy();throw new o(`The graphics card has no room for the ground store (${(m/2**30).toFixed(1)} GB). A smaller store holds less ground at full detail.`,!0)}let B=i.createBuffer({label:`lowest`,size:E.skyline.size,usage:GPUBufferUsage.COPY_SRC,mappedAtCreation:!0});new Int32Array(B.getMappedRange()).fill(-(2**30)),B.unmap();let V=i.createBuffer({label:`chunks to fill`,size:196624,usage:GPUBufferUsage.STORAGE|y|_,mappedAtCreation:!0});new Uint32Array(V.getMappedRange(0,16)).set([0,1,1,0]),V.unmap();let[H,U,W,G,K,q,J,Y,X,Z,se,ce,le,ue,de,et]=await z,Q=null,tt=!1,$=Math.ceil(u/64),nt={pageCount:u,unit:te,splatCount:d,chunkCount:c,room:n,bytes:m,spare:l,pages:E.pages,place:E.place,look:E.look,table:E.table,ground:{nodes:E.nodes,field:E.field,stock:E.stock,lists:E.lists,plans:E.plans},stats:{waiting:1,made:0,full:0,bricks:0,strain:1,keep:0},attach(n){let r={21:t.sampler,22:t.wide,23:t.close,24:t.globe},a={20:t.heights,...r};return Q={choose:i.createBindGroup({layout:M,entries:[n.uniform,E.nodes,E.plans,E.control,E.pages,E.table,E.lists,E.skyline,n.sight].map((e,t)=>({binding:t,resource:{buffer:e}}))}),again:A(e,W,a,E.lists,E.field),splits:A(e,U,a,E.lists,E.field),kids:A(e,H,a,E.lists,E.field),cells:k(e,G,E.lists,E.field,null,E.place,null,E.table,E.nodes,E.control,n.uniform,E.made,V),splatter:A(e,K,r,E.lists,E.field,null,E.place,E.look,null,null,null,n.uniform,E.made,V),page:k(e,q,E.lists,null,E.pages,null,E.look,null,null,null,null,E.made)},{program:et,group:k(e,et,n.uniform,E.pages,n.drawing,n.blocks,E.nodes,E.table,E.control,n.inPicture,E.skyline)}},prepare(e,t){if(!Q)throw Error(`attach the ground before drawing it`);let n=e.beginComputePass(t(`choose`));n.setBindGroup(0,Q.choose);let r=(e,t)=>{n.setPipeline(e),n.dispatchWorkgroups(t)};tt?(r(Y,F),r(X,$),r(Z,1),r(se,$),r(ce,$),r(le,6)):(r(J,Math.ceil(Math.max(a,s,c)/64)),tt=!0),r(ue,1),n.end(),e.clearBuffer(V,0,4),e.clearBuffer(V,12,4);let i=e.beginComputePass(t(`build`));i.setPipeline(W),i.setBindGroup(0,Q.again),i.dispatchWorkgroupsIndirect(E.plans,72),i.setPipeline(U),i.setBindGroup(0,Q.splits),i.dispatchWorkgroupsIndirect(E.plans,60),i.setPipeline(H),i.setBindGroup(0,Q.kids),i.dispatchWorkgroupsIndirect(E.plans,12),i.setPipeline(G),i.setBindGroup(0,Q.cells),i.dispatchWorkgroupsIndirect(E.plans,24),i.setPipeline(K),i.setBindGroup(0,Q.splatter),i.dispatchWorkgroupsIndirect(V,0),i.setPipeline(q),i.setBindGroup(0,Q.page),i.dispatchWorkgroupsIndirect(E.plans,24),i.end();let o=e.beginComputePass(t(`choose`));o.setPipeline(de),o.setBindGroup(0,Q.choose),o.dispatchWorkgroups(Math.ceil(a/64)),o.end(),e.copyBufferToBuffer(B,0,E.skyline,0,E.skyline.size)},counts:{buffer:E.control,bytes:48},hear(e,t){let n=new Int32Array(e,t,12),r=new Float32Array(e,t,12);nt.stats={waiting:n[7],keep:r[8],strain:r[9],made:n[10],bricks:(a-n[0])*8,full:1-Math.min(n[0]/a,n[1]/s,n[2]/c)}},destroy(){for(let e of[...Object.values(E),B,V])e.destroy()}};if(re>u)throw Error(`room for too few bricks`);return nt}var B=48,V=8,H=16,U=48,W=96,G=1<<20,K=65536;async function q(e,t){if(v(S,`Work`).size!==B)throw Error(`the Work record changed size`);let[n,r,i,a,o,s,c,l,u,d,f,p]=await Promise.all([D(e,`shade`),D(e,`empty`),D(e,`cut`,{entry:`finish`}),O(e,`hull`,[],()=>({depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`greater`}})),D(e,`behind`,{entry:`shrink`}),D(e,`behind`,{entry:`pick`}),D(e,`behind`,{entry:`finish`}),D(e,`splat`),O(e,`wide`,[],e=>({fragment:{module:e,entryPoint:`show`,targets:[]},depthStencil:{format:`depth32float`,depthWriteEnabled:!1,depthCompare:`always`}})),e.atomics64?null:D(e,`ties`),D(e,`filter`),O(e,`pack`,[],e=>({fragment:{module:e,entryPoint:`show`,targets:[{format:t}]}}))]);return{shade:n,empty:r,finish:i,hull:a,shrink:o,pick:s,picked:c,splat:l,wide:u,ties:d,filter:f,pack:p}}async function J(e,t){let n=Math.sqrt(t.length),r=e.createTexture({label:`heights`,size:[n,n],format:`rg32float`,mipLevelCount:Math.log2(n)+1,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),i=new Float32Array(n*n*2),a=(e,r)=>t[Math.max(0,Math.min(n-1,r))*n+Math.max(0,Math.min(n-1,e))],o=()=>new Promise(e=>{setTimeout(e,0)});for(let e=0;e<n;++e%96==0&&await o())for(let r=0;r<n;r++){let o=e*n+r,s=Math.hypot(a(r+1,e)-a(r-1,e),a(r,e+1)-a(r,e-1))/14/402,c=Math.max(0,Math.min(1,(s-.02)/.5));i[o*2]=t[o]/14,i[o*2+1]=t[o]===0?0:c*(2-c)}for(let t=0;;t++){if(e.queue.writeTexture({texture:r,mipLevel:t},i,{bytesPerRow:n*8},[n,n]),n===1)return r;let a=n/2,s=new Float32Array(a*a*2);for(let e=0;e<a;++e%256==0&&await o())for(let t=0;t<a;t++)for(let r=0;r<2;r++){let o=(2*e*n+2*t)*2+r,c=o+n*2;s[(e*a+t)*2+r]=(i[o]+i[o+2]+i[c]+i[c+2])/4}i=s,n=a}}async function Y(e,t,n){let{device:r}=e,i=await Promise.all(n.map(async e=>createImageBitmap(await(await fetch(e)).blob(),{colorSpaceConversion:`none`}))),a=i[0].width,o=i[0].height,s=Math.floor(Math.log2(a))+1,c=`rgba8unorm`,l=r.createTexture({label:t,size:[a,o,n.length],format:c,mipLevelCount:s,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),u=await O(e,`mips`,[],e=>({fragment:{module:e,entryPoint:`show`,targets:[{format:c}]}})),d=r.createSampler({magFilter:`linear`,minFilter:`linear`}),f=r.createCommandEncoder();return i.forEach((t,n)=>{r.queue.copyExternalImageToTexture({source:t},{texture:l,origin:[0,0,n]},[a,o]),t.close();let i=e=>l.createView({dimension:`2d`,baseArrayLayer:n,arrayLayerCount:1,baseMipLevel:e,mipLevelCount:1});for(let t=1;t<s;t++){let n=f.beginRenderPass({colorAttachments:[{view:i(t),loadOp:`clear`,storeOp:`store`}]});n.setPipeline(u),n.setBindGroup(0,k(e,u,i(t-1),d)),n.draw(3),n.end()}}),r.queue.submit([f.finish()]),l}async function X(t,n,r){let i=await c(r),[a,o,s,l]=await Promise.all([fetch(`${t}height.bin`).then(e=>{if(!e.ok)throw Error(`no height.bin`);return e.arrayBuffer()}),Y(i,`photos, wide`,[`wide`,e[0]].map(e=>`${t}${e}.webp`)),Y(i,`photos, close`,e.slice(1).map(e=>`${t}${e}.webp`)),Y(i,`the whole Earth`,[`${t}earth.webp`])]),u={heights:(await J(i.device,new Uint16Array(a))).createView(),wide:o.createView(),close:s.createView(),globe:l.createView({dimension:`2d`}),sampler:i.device.createSampler({magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`})},d=navigator.gpu.getPreferredCanvasFormat(),[f,p]=await Promise.all([q(i,d),z(i,u,L(Math.min(n,R(i.device.limits))))]);return new Z(i,d,f,p)}var Z=class{gpu;format;p;ground;canvas=new OffscreenCanvas(24,8);width=0;height=0;detail=1.5;pages=!1;drawn={splats:0,pages:0,late:0,worst:0};timer;governor=new h(384);ms=0;lost=!1;context;record=new y(v(S,`Frame`));uniform;meter;blocks;wide;noneWide;ties;drawing;inPicture;sight;backs;nearest;began=performance.now();last=performance.now();clock=64;turn=0;own=[];hullView=null;groups=null;show=null;constructor(e,t,n,r){this.gpu=e,this.format=t,this.p=n,this.ground=r;let{device:i}=e,{STORAGE:a,COPY_DST:o,COPY_SRC:s,INDIRECT:c,UNIFORM:l,MAP_READ:u}=GPUBufferUsage,d=(e,t,n)=>i.createBuffer({label:e,size:t,usage:n});this.context=this.canvas.getContext(`webgpu`),this.context.configure({device:i,format:t,alphaMode:`opaque`}),this.timer=new N(e),this.timer.onWhole=e=>{this.ms=e,this.governor.hear(e,384,r.stats.waiting>0,this.drawn.late/Math.max(1,this.drawn.pages))},this.uniform=d(`frame`,this.record.layout.size,l|o),this.meter=d(`meter`,V,a|o),this.blocks=d(`blocks`,G*4,a),this.wide=d(`wide`,262160,a|c|o),this.noneWide=d(`none wide`,H,s|o),i.queue.writeBuffer(this.noneWide,0,new Uint32Array([6,0,0,0])),this.ties=e.atomics64?null:d(`ties`,786436,a|o),this.drawing=d(`drawing`,B+(r.pageCount+r.chunkCount)*8,a|c|o|s),this.inPicture=d(`pages in the picture`,16+r.pageCount*8,a|c),this.sight=d(`sight`,r.pageCount*4,a),this.backs=Array.from({length:6},()=>({buffer:d(`back`,W,u|o),busy:!1})),this.nearest=i.createSampler(),i.lost.then(()=>{this.lost=!0})}close(){this.lost=!0,this.gpu.device.destroy()}get settled(){let{pages:e,late:t}=this.drawn;return e===0?0:1-t/e}resize(e,t){if(e===this.width&&t===this.height)return;let{device:n}=this.gpu,r=this.ground,i=this.p,{STORAGE_BINDING:a,TEXTURE_BINDING:o,RENDER_ATTACHMENT:s}=GPUTextureUsage;for(let e of this.own)e.destroy();this.width=e,this.height=t,this.canvas.width=e*3,this.canvas.height=t;let c=(r,i,a)=>n.createTexture({label:r,size:[e,t],format:i,usage:a}),l=n.createBuffer({label:`seen`,size:Math.ceil(e*t/2)*16,usage:GPUBufferUsage.STORAGE}),u=c(`picture`,`rgba16float`,a|o),d=c(`smoothed`,`rgba16float`,a|o),f=c(`offsets`,`rg32uint`,a|o),p=c(`hull`,`depth32float`,s|o),m=n.createTexture({label:`least of the hull`,size:[Math.ceil(e/64)*8,Math.ceil(t/64)*8],mipLevelCount:4,format:`r32float`,usage:a|o});this.own=[l,u,d,f,p,m];let h=this.hullView=p.createView(),{gpu:g,uniform:_,drawing:v,inPicture:y,wide:b,ties:x}=this;this.show??=r.attach({uniform:_,drawing:v,blocks:this.blocks,inPicture:y,sight:this.sight}),this.groups={empty:k(g,i.empty,l),finish:k(g,i.finish,null,null,v,y),hull:k(g,i.hull,_,r.pages,this.blocks),shrink:k(g,i.shrink,null,h,...[0,1,2,3].map(e=>m.createView({baseMipLevel:e,mipLevelCount:1})),null,null,null,null,null,this.nearest),pick:k(g,i.pick,_,null,null,null,null,null,m.createView(),r.pages,y,r.table,v),picked:k(g,i.picked,null,null,null,null,null,null,null,null,null,null,v),splat:k(g,i.splat,_,r.pages,v,r.place,r.look,l,h,b,null,x),wide:k(g,i.wide,_,r.pages,v,r.table,r.place,r.look,b,l,h,x),shade:k(g,i.shade,_,l,r.look,u.createView(),f.createView(),r.pages,r.place,h,this.meter,v,r.table,this.sight),filter:k(g,i.filter,_,u.createView(),f.createView(),d.createView()),pack:k(g,i.pack,d.createView(),f.createView(),_)},i.ties&&(this.groups.ties=k(g,i.ties,l,x))}write(e,t,n,r){let i=this.record,a=this.ground.unit,o=e.eye.map(e=>Math.floor(e/a));i.set(`eye_at`,o),i.set(`eye_rest`,e.eye.map((e,t)=>e-o[t]*a)),i.set(`unit`,a),i.set(`middle`,e.eye.map(e=>-e)),i.set(`deep`,n),i.set(`right`,e.right),i.set(`up`,e.up),i.set(`ahead`,e.ahead),i.set(`focal`,.5*this.height/Math.tan(e.fov*.5)),i.set(`width`,this.width),i.set(`height`,this.height),i.set(`near`,.02),i.set(`radius`,1.1),i.set(`spacing`,1),i.set(`widest`,96),i.set(`blend`,.45),i.set(`detail`,this.detail),i.set(`pages`,this.ground.pageCount),i.set(`chunks`,this.ground.chunkCount),i.set(`flags`,this.pages?4:0),i.set(`feet`,[1e9,1e9,1e9]),i.set(`down`,[0,-1,0]),i.set(`speed`,t),i.set(`soon`,t.map(e=>e*.5)),i.set(`soon_ahead`,e.ahead),i.set(`clock`,++this.clock),i.set(`time`,(performance.now()-this.began)/1e3),i.set(`turn`,++this.turn),i.set(`budget`,Math.max(0,Math.min(384,Math.round(r)))),this.gpu.device.queue.writeBuffer(this.uniform,0,i.bytes)}frame(e,t,n,r=!1,i=!1){let{p:a,groups:o,timer:s,width:c,height:l,ground:u}=this,{device:d}=this.gpu;if(!o||this.lost)return;let f=performance.now();this.governor.tick(f-this.last),this.last=f,this.write(e,t,n,i?0:this.governor.families);let p=d.createCommandEncoder({label:`frame`});s.begin(r);let m=e=>({label:e,...s.pass(e)}),h=(e,t,n,r=1)=>{e.setPipeline(a[t]),e.setBindGroup(0,o[t]),typeof n==`number`?e.dispatchWorkgroups(n,r):e.dispatchWorkgroupsIndirect(n,0)},g=(e,t,n=1)=>{let r=p.beginComputePass(m(e));h(r,e,t,n),r.end()};u.prepare(p,m),p.clearBuffer(this.meter),p.clearBuffer(this.drawing,0,B),p.copyBufferToBuffer(this.noneWide,0,this.wide,0,H),this.ties&&p.clearBuffer(this.ties,0,4);let _=p.beginComputePass(m(`cut`));h(_,`empty`,256,Math.ceil(c*l/32768)),_.setPipeline(this.show.program),_.setBindGroup(0,this.show.group),_.dispatchWorkgroups(Math.ceil(u.pageCount/64)),h(_,`finish`,1),_.end();let v=p.beginRenderPass({label:`hull`,...s.pass(`hull`),colorAttachments:[],depthStencilAttachment:{view:this.hullView,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`}});v.setPipeline(a.hull),v.setBindGroup(0,o.hull),v.drawIndirect(this.drawing,24),v.end();let y=p.beginComputePass(m(`splat`));h(y,`shrink`,Math.ceil(c/64),Math.ceil(l/64)),h(y,`pick`,this.inPicture),h(y,`picked`,1),h(y,`splat`,this.drawing),y.end();let b=p.beginRenderPass({label:`wide`,...s.pass(`wide`),colorAttachments:[],depthStencilAttachment:{view:this.hullView,depthReadOnly:!0}});b.setPipeline(a.wide),b.setBindGroup(0,o.wide),b.drawIndirect(this.wide,0),b.end(),a.ties&&g(`ties`,K/64),g(`shade`,Math.ceil(c/8),Math.ceil(l/8)),g(`filter`,Math.ceil(c/8),Math.ceil(l/8));let x=p.beginRenderPass({label:`present`,...s.pass(`present`),colorAttachments:[{view:this.context.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`}]});x.setPipeline(a.pack),x.setBindGroup(0,o.pack),x.draw(3),x.end(),s.end(p);let S=this.backs.find(e=>!e.busy);S&&(p.copyBufferToBuffer(this.drawing,0,S.buffer,0,B),p.copyBufferToBuffer(u.counts.buffer,0,S.buffer,B,U)),d.queue.submit([p.finish()]),s.collect(),S&&(S.busy=!0,S.buffer.mapAsync(GPUMapMode.READ).then(()=>{let e=S.buffer.getMappedRange(),t=new Uint32Array(e);this.drawn={splats:t[4],pages:t[5],late:t[10],worst:t[11]/100},u.hear(e,B),S.buffer.unmap(),S.busy=!1},()=>{S.busy=!1}))}};export{X as openMote};