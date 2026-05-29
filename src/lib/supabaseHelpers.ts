import { supabase } from './supabase'

// Example: Fetch data from a table
export const fetchFromTable = async <T>(
  tableName: string,
  query?: Record<string, any>
): Promise<T[]> => {
  try {
    let queryBuilder = supabase.from(tableName).select('*')

    if (query) {
      Object.entries(query).forEach(([key, value]) => {
        queryBuilder = queryBuilder.eq(key, value)
      })
    }

    const { data, error } = await queryBuilder
    if (error) throw error
    return data as T[]
  } catch (err) {
    console.error(`Error fetching from ${tableName}:`, err)
    throw err
  }
}

// Example: Insert data into a table
export const insertIntoTable = async <T>(
  tableName: string,
  data: T
): Promise<T> => {
  try {
    const { data: result, error } = await supabase
      .from(tableName)
      .insert([data])
      .select()
      .single()

    if (error) throw error
    return result as T
  } catch (err) {
    console.error(`Error inserting into ${tableName}:`, err)
    throw err
  }
}

// Example: Update data in a table
export const updateTable = async <T>(
  tableName: string,
  id: string | number,
  updates: Partial<T>
): Promise<T> => {
  try {
    const { data, error } = await supabase
      .from(tableName)
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data as T
  } catch (err) {
    console.error(`Error updating ${tableName}:`, err)
    throw err
  }
}

// Example: Delete data from a table
export const deleteFromTable = async (
  tableName: string,
  id: string | number
): Promise<void> => {
  try {
    const { error } = await supabase
      .from(tableName)
      .delete()
      .eq('id', id)

    if (error) throw error
  } catch (err) {
    console.error(`Error deleting from ${tableName}:`, err)
    throw err
  }
}
