// Simple API helper for creating a Lead in Frappe
export async function createLead(data) {
  // Use the Vite dev proxy during local development – proxied at /api
  const url = `/api/resource/Lead`;

  // Try to read token/secret from Vite env vars
  const key = import.meta.env.VITE_FRAPPE_KEY;
  const secret = import.meta.env.VITE_FRAPPE_SECRET;
  const auth = key && secret ? `token ${key}:${secret}` : 'token fa505980111171f:5d778a421b374ac';

  const mapValue = (value, map) => {
    if (!value) return "";
    const key = String(value).trim().toLowerCase();
    return map[key] || value;
  };

  const propertyTypeMap = {
    'apartment': 'Apartment',
    'house': 'House',
    'commercial': 'Commercial',
    'multi-family': 'Multi-family',
    'multifamily': 'Multi-family',
    'multi family': 'Multi-family',
    '': '',
  };

  const customerTypeMap = {
    'homeowner': 'Homeowner',
    'architect': 'Architect',
    'builder': 'Builder',
    'contractor': 'Contractor',
    'business': 'Commercial',
    'commercial': 'Commercial',
  };

  const productInterestMap = {
    'windows': 'Windows',
    'doors': 'Entrance Doors',
    'entrance doors': 'Entrance Doors',
    'sliding doors': 'Sliding Doors',
    'full project': 'Full Project',
    'carpentry': 'Full Project',
  };

  const projectTypeMap = {
    'renovation': 'Renovation',
    'new build': 'New Build',
    'newbuild': 'New Build',
    'replacement': 'Replacement',
    'planning': 'Planning',
  };

  const quantityMap = {
    '1-3': '1–5',
    '1-5': '1–5',
    '4-10': '6–15',
    '6-15': '6–15',
    '10+': '15+',
    '15+': '15+',
  };

  const materialMap = {
    'upvc': 'uPVC',
    'pvc': 'uPVC',
    'aluminium': 'Aluminium',
    'aluminum': 'Aluminium',
    'wood': 'Wood',
    'wood-aluminium': 'Wood-Aluminium',
    'wood-aluminum': 'Wood-Aluminium',
    'mixed': 'Wood-Aluminium',
    'not sure': 'Not sure',
  };

  const budgetMap = {
    '<5k': '< €5k',
    'under5k': '< €5k',
    '5k-15k': '€5k–€15k',
    '15k-40k': '€15k–€40k',
    '15k-30k': '€15k–€40k',
    '40k+': '€40k+',
    'over30k': '€40k+',
    'not sure': 'Not sure',
  };

  const timelineMap = {
    'asap': 'ASAP',
    'urgent': 'ASAP',
    '1-3 months': '1–3 months',
    '1-3months': '1–3 months',
    '3-6 months': '3–6 months',
    '3-6months': '3–6 months',
    '6+ months': '6+ months',
    '6+months': '6+ months',
    'flexible': '6+ months',
  };

  // Build explicit payload, preserving other data but normalizing select fields
  const payload = {
    ...data,
    custom_property_type: mapValue(data.custom_property_type ?? data.property_type ?? data['Property Type'], propertyTypeMap),
    custom_customer_type: mapValue(data.custom_customer_type ?? data.customer_type, customerTypeMap),
    custom_product_interest: mapValue(data.custom_product_interest ?? data.product_interest, productInterestMap),
    custom_project_type: mapValue(data.custom_project_type ?? data.project_type, projectTypeMap),
    custom_quantity: mapValue(data.custom_quantity ?? data.quantity, quantityMap),
    custom_material_preference: mapValue(data.custom_material_preference ?? data.material, materialMap),
    custom_budget: mapValue(data.custom_budget ?? data.budget, budgetMap),
    custom_timeline: mapValue(data.custom_timeline ?? data.timeline, timelineMap),
  };

  console.log('FINAL PAYLOAD', payload);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: auth,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Frappe error: ${res.status} ${text}`);
  }

  return res.json();
}

export default createLead;
